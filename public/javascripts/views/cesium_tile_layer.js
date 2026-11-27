import { TILE_URL_TEMPLATE, TILE_SIZE, MIN_ZOOM, MAX_ZOOM, CREDIT } from '../constants/cesium.js'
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

export const render = tileLayer => {
  const provider = new Cesium.UrlTemplateImageryProvider({
    url: TILE_URL_TEMPLATE.replace('{y}', '{reverseY}'),
    tilingScheme: new Cesium.GeographicTilingScheme(),
    tileWidth: TILE_SIZE,
    tileHeight: TILE_SIZE,
    minimumLevel: MIN_ZOOM,
    maximumLevel: MAX_ZOOM,
    credit: CREDIT,
  })

  const layer = tileLayer.addImageryProvider(provider)

  layer.minificationFilter  = Cesium.TextureMinificationFilter.LINEAR
  layer.magnificationFilter = Cesium.TextureMagnificationFilter.LINEAR
}
