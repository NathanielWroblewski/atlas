import { MAX_OVERZOOM, MAX_ZOOM, TILE_SIZE } from '../constants/cesium.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const render = ({ widget, cesium }) => {
  const scene = widget.scene
  const levelsWide = 2 * Math.pow(2, MAX_ZOOM) // tiles around the equator at max zoom
  const metersPerTexel = (2 * Math.PI * cesium.Ellipsoid.WGS84.maximumRadius) / (levelsWide * TILE_SIZE)
  const fov = scene.camera.frustum.fovy || cesium.Math.toRadians(60)
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const viewportPx = widget.canvas.clientHeight * dpr
  const minDist = (metersPerTexel * MAX_OVERZOOM * viewportPx) / (2 * Math.tan(fov / 2))

  scene.screenSpaceCameraController.minimumZoomDistance = Math.max(minDist, 50);
  scene.maximumZoomDistance = 40000000;
}

export default render
