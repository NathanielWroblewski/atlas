// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const renderScene = scene => {
  scene.fxaa = false // FXAA softens the image
  scene.msaaSamples = 4
  scene.highDynamicRange = false
  scene.screenSpaceCameraController.enableTilt = true
  scene.backgroundColor = Cesium.Color.TRANSPARENT
}

const renderGlobe = globe => {
  globe.maximumScreenSpaceError = 1   // default 2; lower = Cesium requests finer tiles sooner
  globe.preloadAncestors = true       // keep coarser parents so there are never holes
  globe.preloadSiblings = true        // fetch neighbors of visible tiles ahead of time
  globe.tileCacheSize = 1500          // keep more tiles in memory to avoid re-fetching
  globe.showGroundAtmosphere = false  // keep true Blue Marble colours
  globe.enableLighting = false
  globe.baseColor = Cesium.Color.BLACK
}

const renderSky = sky => {
  sky.atmosphereRayleighCoefficient = new Cesium.Cartesian3(3.5e-6, 13.0e-6, 28.4e-6)
  sky.atmosphereLightIntensity = 10
  sky.brightnessShift = 0
  sky.saturationShift = 0.1
  sky.hueShift = 0
}

const renderTileLayer = () => {
  const geodetic = PROFILE === 'geodetic'
  const provider = new Cesium.UrlTemplateImageryProvider({
    url: TILE_URL.replace("{y}", TMS_Y ? "{reverseY}" : "{y}"),
    tilingScheme: geodetic
      ? new Cesium.GeographicTilingScheme()
      : new Cesium.WebMercatorTilingScheme(),
    tileWidth: TILE_SIZE,
    tileHeight: TILE_SIZE,
    minimumLevel: MIN_ZOOM,
    maximumLevel: MAX_ZOOM,
    credit: 'NASA Blue Marble',
  })

  const layer = scene.imageryLayers.addImageryProvider(provider);
  layer.minificationFilter  = Cesium.TextureMinificationFilter.LINEAR;
  layer.magnificationFilter = Cesium.TextureMagnificationFilter.LINEAR;
}

const renderCamera = camera => {
  
}

const render = () => {
  const widget = new Cesium.CesiumWidget('globe', {
    baseLayer: false, // do not fetch Ion UI from Cesium Ion
    useBrowserRecommendedResolution: false, // fix retina display blur by specifying device pixel ratio
    skyAtmosphere: new Cesium.SkyAtmosphere(),
    contextOptions: { webgl: { antialias: true, alpha: true } },
    skyBox: false,
    orderIndependentTranslucency: false,
  });

  const DPR = Math.min(window.devicePixelRatio || 1, 2)
  widget.resolutionScale = DPR;

  const scene = widget.scene;
  const globe = scene.globe;
  const sky = scene.skyAtmosphere;

  renderSky(sky)
  renderGlobe(globe)
  renderScene(scene)
  renderCamera(scene.screenSpaceCameraController)
}
