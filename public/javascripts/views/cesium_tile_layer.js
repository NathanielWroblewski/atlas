import { TILE_SIZE, MIN_ZOOM, MAX_ZOOM, CREDIT } from '../constants/cesium.js'
import { TILE_URL_TEMPLATE } from '../constants/media.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const render = ({ tileLayer, cesium }) => {
  const provider = new cesium.UrlTemplateImageryProvider({
    url: TILE_URL_TEMPLATE.replace('{y}', '{reverseY}'),
    tilingScheme: new cesium.GeographicTilingScheme(),
    tileWidth: TILE_SIZE,
    tileHeight: TILE_SIZE,
    minimumLevel: MIN_ZOOM,
    maximumLevel: MAX_ZOOM,
    credit: CREDIT,
  })

  const layer = tileLayer.addImageryProvider(provider)

  layer.minificationFilter  = cesium.TextureMinificationFilter.LINEAR
  layer.magnificationFilter = cesium.TextureMagnificationFilter.LINEAR
}

export default render
