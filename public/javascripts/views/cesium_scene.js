const render = ({ scene, color, cesium }) => {
  scene.fxaa = false; // FXAA softens the image
  scene.msaaSamples = 4;
  scene.highDynamicRange = false;
  scene.screenSpaceCameraController.enableTilt = true;
  scene.backgroundColor = color;
  scene.camera.setView({ destination: cesium.Cartesian3.fromDegrees(-40, 20, 10000000) })
}

export default render
