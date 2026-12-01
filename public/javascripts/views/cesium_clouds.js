import { CLOUD_URL } from '../constants/media.js'
import {
  CLOUD_HEIGHT,
  CLOUD_MAX_ALPHA,
  CLOUD_SHOW_ABOVE_HEIGHT,
  CLOUD_HIDE_BELOW_HEIGHT,
  CLOUD_DRIFT_DPS,  
} from '../constants/cesium.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const smooth = t => {
  const clamped = Math.min(Math.max(t, 0), 1)

  return clamped * clamped * (3 - 2 * clamped)
}

const render = ({ scene, cesium }) => {
  const appearance = new cesium.MaterialAppearance({
    material: cesium.Material.fromType('Image', {
      image: CLOUD_URL,
      color: new cesium.Color(1, 1, 1, 0),
    }),
    translucent: true,
    faceForward: false,
    flat: true, // unlit: clouds stay white on the night side too
    closed: false,
  })

  const clouds = scene.primitives.add(new cesium.Primitive({
    geometryInstances: new cesium.GeometryInstance({
      geometry: new cesium.RectangleGeometry({
        rectangle: cesium.Rectangle.MAX_VALUE,
        height: CLOUD_HEIGHT,
        granularity: cesium.Math.toRadians(1),
        vertexFormat: cesium.MaterialAppearance.MaterialSupport.TEXTURED.vertexFormat,
      }),
    }),
    appearance,
    asynchronous: false,
    show: false,
  }))

  let angle = 0
  let last = window.performance.now()

  scene.preRender.addEventListener(() => {
    const h = scene.camera.positionCartographic.height
    const f = smooth((h - CLOUD_HIDE_BELOW_HEIGHT) / (CLOUD_SHOW_ABOVE_HEIGHT - CLOUD_HIDE_BELOW_HEIGHT))
    clouds.show = f > 0.005
    appearance.material.uniforms.color.alpha = f * CLOUD_MAX_ALPHA

    const now = window.performance.now()
    angle += cesium.Math.toRadians(CLOUD_DRIFT_DPS) * (now - last) / 1000
    last = now
    clouds.modelMatrix = cesium.Matrix4.fromRotationTranslation(cesium.Matrix3.fromRotationZ(angle))
  })
}

export default render
