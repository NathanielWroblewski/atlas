import { PIN_IMG } from '../constants/media.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const render = ({ scene, cesium }) => {
  const billboards = scene.primitives.add(new cesium.BillboardCollection())
  const pin = billboards.add({
    image: PIN_IMG,
    position: cesium.Cartesian3.ZERO,
    show: false,
    verticalOrigin: cesium.VerticalOrigin.BOTTOM,
    disableDepthTestDistance: Number.POSITIVE_INFINITY,
  })
  
}

export default render
