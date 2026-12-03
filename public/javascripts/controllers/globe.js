import Base from './base.js'
import renderWidget from '../views/cesium_widget.js'
import renderScene from '../views/cesium_scene.js'
import renderGlobe from '../views/cesium_globe.js'
import renderSky from '../views/cesium_sky.js'
import renderTileLayer from '../views/cesium_tile_layer.js'
import renderZoomLimits from '../views/cesium_zoom_limits.js'
import renderClouds from '../views/cesium_clouds.js'
import { PIN_IMG } from '../constants/media.js'
import { SO_COUNTRIES, SO_STATES } from '../constants/config.js'
import { nameToGeoJSON } from '../utils/name_to_geo.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const HIGHLIGHT_COLOR = '#ffd54a'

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
    })  
    // highlighting
    this.dataSourceCollection = new cesium.DataSourceCollection()
    this.dataSourceDisplay = new cesium.DataSourceDisplay({
      scene: this.widget.scene,
      dataSourceCollection: this.dataSourceCollection,
    })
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
    
    // TODO: Country Highlighting
    this._preRenderDataSourceDisplay = () => {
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
    const cesium = this.cesium
    const color = cesium.Color.fromCssColorString(HIGHLIGHT_COLOR)
    const border = [SO_COUNTRIES, SO_STATES].includes(solutionObject)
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
      { clampToGround: true, fill: color.withAlpha(0.18), stroke: color, strokeWidth: 3  },
    )

    // clamped polygons don't draw outlines, so add the border as clamped polylines
    return this.drawBorder(this.highlight)
  }

  drawBorder (country) {
    const cesium = this.cesium
    const points = []

    for (const e of [...country.entities.values]) {
      if (!e.polygon) continue;

      const positions = e.polygon.hierarchy.getValue(this.widget.clock.currentTime).positions;

      points.push(...positions);

      this.highlight.entities.add({
        polyline: {
          positions: [...positions, positions[0]],
          clampToGround: true,
          width: 3,
          material: cesium.Color.fromCssColorString(HIGHLIGHT_COLOR),
        },
      });
    }

    return points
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
  }

  hidePin () {
    this.pin.show = false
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
}

export default Globe
