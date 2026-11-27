
import Base from './base.js'
import { MAX_OVERZOOM, MAX_ZOOM, TILE_SIZE } from '../constants/cesium.js'
import { importWithFallback } from '../utils/import.js'

const Cesium = await importWithFallback(
  'https://cdn.jsdelivr.net/npm/cesium@1.120.0/Build/Cesium/Cesium.js',
  '../vendor/cesium@v1.120.0.min.js'
)

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

class Globe extends Base {
  constructor ({ element }) {
    super()

    this.element = document.querySelector(element)
    this.widget = new Cesium.CesiumWidget(element.replace(/^#/, ''), {
      baseLayer: false,
      useBrowserRecommendedResolution: false, // render at true device resolution (fixes retina blur)
      skyAtmosphere: new Cesium.SkyAtmosphere(),
      contextOptions: { webgl: { antialias: true, alpha: true } },
      skyBox: false,
      orderIndependentTranslucency: false,
    })
  }

  render () {
    const scene = this.widget.scene
    
    renderWidget(this.widget)
    renderScene(scene)
    renderGlobe(scene.globe)
    renderSky(scene.skyAtmosphere)
    renderTileLayer(scene.imageryLayers)
    renderZoomLimits(this.widget)
    // renderClouds() TODO: render clouds
  }

  setListeners () {
    this.handleResize = () => this.renderZoomLimits(this.widget)

    window.addEventListener('resize', this.handleResize)
    // TODO: Country Highlighting
  }

  removeListeners () {
    window.removeEventListener('resize', this.handleResize)
    // TODO: Remove country highlighting
  }
}

export default Globe
