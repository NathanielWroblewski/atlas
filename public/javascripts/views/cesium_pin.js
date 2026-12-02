import { PIN_IMG } from '../constants/media.js'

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
