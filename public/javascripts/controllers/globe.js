import Base from './base.js'
import renderWidget from '../views/cesium_widget.js'
import renderScene from '../views/cesium_scene.js'
import renderGlobe from '../views/cesium_globe.js'
import renderSky from '../views/cesium_sky.js'
import renderTileLayer from '../views/cesium_tile_layer.js'
import renderZoomLimits from '../views/cesium_zoom_limits.js'
import renderClouds from '../views/cesium_clouds.js'
import { PIN_IMG } from '../constants/media.js'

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
    const billboards = this.widget.scene.primitives.add(new cesium.BillboardCollection())
    this.pin = billboards.add({
      image: PIN_IMG,
      position: cesium.Cartesian3.ZERO,
      show: false,
      verticalOrigin: cesium.VerticalOrigin.BOTTOM,
      disableDepthTestDistance: Number.POSITIVE_INFINITY,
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
    let ready = false

    this.widget.scene.globe.tileLoadProgressEvent.addEventListener(pending => {
      if (!ready && pending === 0 && globe.tilesLoaded) {
        ready = true
        this.loading.classList.add('done') 
      }
    })

    setTimeout(() => this.loading.classList.add('done'), 8000) // safety net
    
    this.handleResize = () => this.renderZoomLimits(this.widget)

    window.addEventListener('resize', this.handleResize)
    
    // TODO: Country Highlighting
  }

  removeListeners () {
    window.removeEventListener('resize', this.handleResize)
    // TODO: Remove country highlighting
  }

  setPinOnClick (setGuessHandler) {
    const cesium = this.cesium
    const scene = this.widget.scene
    const camera = this.widget.camera
    const pin = this.pin
    const handler = new cesium.ScreenSpaceEventHandler(this.widget.canvas)

    handler.setInputAction(click => {
      const ray = camera.getPickRay(click.position)
      if (!ray) return;

      const cartesian = scene.globe.pick(ray, scene)
      if (!cesium.defined(cartesian)) return;

      pin.position = cartesian
      pin.show = true

      setGuessHandler(cartesian)
    }, cesium.ScreenSpaceEventType.LEFT_CLICK)
  }
}

export default Globe
