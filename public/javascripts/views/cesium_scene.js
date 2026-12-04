// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const render = ({ scene, color, cesium }) => {
  scene.fxaa = false; // FXAA softens the image
  scene.msaaSamples = 4;
  scene.highDynamicRange = false;
  scene.screenSpaceCameraController.enableTilt = true;
  scene.backgroundColor = color;
  scene.camera.setView({ destination: cesium.Cartesian3.fromDegrees(-40, 20, 10000000) })
}

export default render
