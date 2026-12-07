import Base from './base.js'
import renderWidget from '../views/cesium_widget.js'
import renderScene from '../views/cesium_scene.js'
import renderGlobe from '../views/cesium_globe.js'
import renderSky from '../views/cesium_sky.js'
import renderTileLayer from '../views/cesium_tile_layer.js'
import renderZoomLimits from '../views/cesium_zoom_limits.js'
import renderClouds from '../views/cesium_clouds.js'
import { nameToGeoJSON } from '../utils/name_to_geo.js'
import { PIN_IMG } from '../constants/media.js'
import {
  CHANGE_BORDER_RESOLUTION_HEIGHT_THRESHOLD,
  NEAR_BORDER_THICKNESS_PX,
  FAR_BORDER_THICKNESS_PX,
  FAR_BORDER_ALTITUDE_METERS,
} from '../constants/cesium.js'
import {
  SO_COUNTRIES,
  SO_COUNTRY_CAPITALS,
  SO_STATES,
  SO_STATE_CAPITALS,
  SO_REGIONS,
  SO_OCEANS,
  SO_SEAS,
  SO_AIRPORTS,
} from '../constants/config.js'
import { HIGHLIGHT_COLOR, HIGHLIGHT_ALPHA, BORDER_COLOR, BORDER_ALPHA } from '../constants/colors.js'
import COUNTRIES_GEOJSON from '../data/countries.slim.geojson' with { type: 'json' }
import STATES_GEOJSON from '../data/states.slim.geojson' with { type: 'json' }

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

class Globe extends Base {
  constructor ({ element, loading, cesium }) {
    super()

    this.cesium = cesium
    this.loading = loading
    this.widget = new cesium.CesiumWidget(element.replace(/^#/, ''), {
      baseLayer: false,
      useBrowserRecommendedResolution: false, // render at true device resolution (fixes retina blur)
      skyAtmosphere: new cesium.SkyAtmosphere(),
      contextOptions: { webgl: { antialias: true, alpha: true } },
      skyBox: false,
      orderIndependentTranslucency: false,
    })

    // pinpointing
    const billboards = this.widget.scene.primitives.add(new cesium.BillboardCollection())
    this.pin = billboards.add({
      image: PIN_IMG,
      position: cesium.Cartesian3.ZERO,
      show: false,
      verticalOrigin: cesium.VerticalOrigin.BOTTOM,
      disableDepthTestDistance: Number.POSITIVE_INFINITY,
    })  
    this.isPinPlaced = false
    this.occluder = new cesium.EllipsoidalOccluder(
      cesium.Ellipsoid.WGS84,
      cesium.Cartesian3.ZERO,
    )

    // highlighting
    this.dataSourceCollection = new cesium.DataSourceCollection()
    this.dataSourceDisplay = new cesium.DataSourceDisplay({
      scene: this.widget.scene,
      dataSourceCollection: this.dataSourceCollection,
    })

    // Change highlighted border resolutions at specific heights
    this.isFar = true

    this.borders = {
      countries: {
        data: null,
        loading: false,
      },
      states: {
        data: null,
        loading: false,
      },
      highlighted: {
        near: [],
        far: [],
      }
    }
  }

  render () {
    const cesium = this.cesium
    const scene = this.widget.scene
    const { BLACK, TRANSPARENT } = cesium.Color

    renderWidget(this.widget)
    renderScene({ scene, cesium, color: TRANSPARENT })
    renderGlobe({ globe: scene.globe, color: BLACK })
    renderSky({ sky: scene.skyAtmosphere, cesium })
    renderTileLayer({ tileLayer: scene.imageryLayers, cesium })
    renderZoomLimits({ widget: this.widget, cesium })
    renderClouds({ scene, cesium })
  }

  setListeners () {
    const globe = this.widget.scene.globe

    // Loading screen
    let ready = false

    this.widget.scene.globe.tileLoadProgressEvent.addEventListener(pending => {
      if (!ready && pending === 0 && globe.tilesLoaded) {
        ready = true
        this.loading.classList.add('done') 
      }
    })

    setTimeout(() => this.loading.classList.add('done'), 8000) // safety net
    
    // Resizing window
    this.handleResize = () => renderZoomLimits({ widget: this.widget, cesium: this.cesium })

    window.addEventListener('resize', this.handleResize)
    
    this._preRenderDataSourceDisplay = () => {
      this.updateHighlightedBorderResolution()
      this.updatePinVisibility()
      this.dataSourceDisplay.update(this.widget.clock.currentTime)
    }

    this.widget.scene.preRender.addEventListener(this._preRenderDataSourceDisplay)
  }

  removeListeners () {
    // Remove resetting zoom limits on resize
    window.removeEventListener('resize', this.handleResize)

    // Remove country highlighting
    if (this._preRenderDataSourceDisplay) {
      this.widget.scene.preRender.removeEventListener(this._preRenderDataSourceDisplay)
    }
  }

  setPinOnClick (setGuessHandler) {
    const cesium = this.cesium
    const scene = this.widget.scene
    const camera = this.widget.camera
    const pin = this.pin

    this.pinOnClickHandler = new cesium.ScreenSpaceEventHandler(this.widget.canvas)

    this.pinOnClickHandler.setInputAction(click => {
      const ray = camera.getPickRay(click.position)
      if (!ray) return;

      const cartesian = scene.globe.pick(ray, scene)
      if (!cesium.defined(cartesian)) return;

      pin.position = cartesian
      pin.show = true
      this.isPinPlaced = true

      setGuessHandler(cartesian)
    }, cesium.ScreenSpaceEventType.LEFT_CLICK)
  }

  removePinOnClick () {    
    if (this.pinOnClickHandler) {
      this.pinOnClickHandler.destroy()
    }

    this.pinOnClickHandler = null
  }

  findLocation (solutionObject, prompt) {
    return nameToGeoJSON(solutionObject, prompt)
  }

  async highlightLocation (solutionObject, geoJSON) {
    const border = SO_REGIONS.includes(solutionObject)
      ? await this.highlightRegion(geoJSON) 
      : this.highlightCapital(geoJSON)

    this.dataSourceCollection.add(this.highlight)

    return border
  }

  async highlightRegion (geoJSON) {
    const cesium = this.cesium
    const color = cesium.Color.fromCssColorString(HIGHLIGHT_COLOR)
    
    this.highlight = await cesium.GeoJsonDataSource.load(
      { type: 'FeatureCollection', features: [geoJSON] },
      { clampToGround: true, fill: color.withAlpha(HIGHLIGHT_ALPHA), stroke: color, strokeWidth: 3  },
    )

    // clamped polygons don't draw outlines, so add the border as clamped polylines
    return this.drawBorder(this.highlight)
  }

  drawBorder (country) {
    const cesium = this.cesium
    const points = []
    const material = cesium.Color.fromCssColorString(HIGHLIGHT_COLOR)

    this.borders.highlighted.near = []
    this.borders.highlighted.far = []

    for (const e of [...country.entities.values]) {
      if (!e.polygon) continue;

      const positions = e.polygon.hierarchy.getValue(this.widget.clock.currentTime).positions
      const ring = [...positions, positions[0]]

      points.push(...positions)

      // when zoomed in, render more detail
      this.borders.highlighted.near.push(this.highlight.entities.add({
        polyline: { positions: ring, clampToGround: true, width: NEAR_BORDER_THICKNESS_PX, material }
      }))

      // when zoomed out, render less detail
      const raised = ring.map(point => {
        const { longitude, latitude } = cesium.Cartographic.fromCartesian(point)

        return cesium.Cartesian3.fromRadians(longitude, latitude, FAR_BORDER_ALTITUDE_METERS)
      })

      this.borders.highlighted.far.push(this.highlight.entities.add({
        polyline: {
          positions: raised,
          clampToGround: false,
          arcType: cesium.ArcType.GEODESIC,
          width: FAR_BORDER_THICKNESS_PX,
          material,
        },
      }))
    }

    this.updateHighlightedBorderResolution(true)

    return points
  }

  updateHighlightedBorderResolution (force = false) {
    const camera = this.widget.scene.camera
    const isFar = camera.positionCartographic.height > CHANGE_BORDER_RESOLUTION_HEIGHT_THRESHOLD

    if (!force && isFar === this.isFar) return;

    this.isFar = isFar

    for (const line of this.borders.highlighted.near) line.show = !isFar
    for (const line of this.borders.highlighted.far) line.show = isFar
  }

  highlightCapital (geoJSON) {
    const cesium = this.cesium
    const [lon, lat] = geoJSON.geometry.coordinates
    const position = cesium.Cartesian3.fromDegrees(lon, lat)

    this.highlight = new cesium.CustomDataSource('highlight')
    this.highlight.entities.add({
      position,
      point: {
        pixelSize: 14,
        color: cesium.Color.fromCssColorString(HIGHLIGHT_COLOR),
        outlineColor: cesium.Color.BLACK,
        outlineWidth: 2,
      },
    })

    return [position]
  }

  clearHighlightedLocation () {
    if (this.highlight) {
      this.dataSourceCollection.remove(this.highlight, true)
    }

    this.borders.highlighted.near = []
    this.borders.highlighted.far = []
  }

  hidePin () {
    this.pin.show = false
    this.isPinPlaced = false
  }

  flyToLocation (points) {
    const cesium = this.cesium
    const camera = this.widget.scene.camera
    const currentZoom = camera.positionCartographic.height
    const center = cesium.BoundingSphere.fromPoints(points).center
    const { latitude, longitude } = cesium.Cartographic.fromCartesian(center)
    const destination = cesium.Cartesian3.fromRadians(longitude, latitude, currentZoom)

    this.widget.scene.camera.flyTo({
      destination,
      orientation: {
        heading: 0,
        pitch: -cesium.Math.PI_OVER_TWO, // looking straight down
        roll: 0,
      },
      duration: 1.5,
    })
  }

  // Border visibility

  async toggleBorders (solutionObject, showBorders) {
    if (!showBorders) {
      this.hideCountryBorders()
      this.hideStateBorders()
    }

    if (showBorders && [SO_COUNTRIES, SO_COUNTRY_CAPITALS, SO_OCEANS, SO_SEAS].includes(solutionObject)) {
      this.showCountryBorders()
      this.hideStateBorders()
    }

    if (showBorders && [SO_STATES, SO_STATE_CAPITALS, SO_AIRPORTS].includes(solutionObject)) {
      this.showStateBorders()
      this.showCountryBorders()
    }
  }

  async showBorders (regionType) {
    const cesium = this.cesium
    const key = regionType === 'states' ? 'states' : 'countries'
    const dataset = key === 'states' ? STATES_GEOJSON : COUNTRIES_GEOJSON

    if (this.borders[key].data || this.borders[key].loading) return;

    this.borders[key].loading = true
    this.borders[key].data = await cesium.GeoJsonDataSource.load(dataset, {
      stroke: cesium.Color.fromCssColorString(BORDER_COLOR).withAlpha(BORDER_ALPHA),
      strokeWidth: 2,
      fill: cesium.Color.TRANSPARENT,
      clampToGround: false, // clamped polygons won't draw outlines
    })
    this.borders[key].loading = false

    this.dataSourceCollection.add(this.borders[key].data)
  }

  async showCountryBorders () {
    this.showBorders('countries')
  }

  async showStateBorders () {
    this.showBorders('states')
  }

  hideCountryBorders () {
    if (this.borders.countries.data) {
      this.dataSourceCollection.remove(this.borders.countries.data)
      this.borders.countries.data = null
    }
  }

  hideStateBorders () {
    if (this.borders.states.data) {
      this.dataSourceCollection.remove(this.borders.states.data)
      this.borders.states.data = null
    }
  }

  updatePinVisibility () {
    if (!this.isPinPlaced) return;

    // occlude the pin when it's on the other side of the globe
    // since we've disabled depth testing in order to render different
    // highlighted border resolutions (when far, render the border above the ground and over the pin)
    this.occluder.cameraPosition = this.widget.scene.camera.positionWC
    this.pin.show = this.occluder.isPointVisible(this.pin.position)
  }
}

export default Globe
