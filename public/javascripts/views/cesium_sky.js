// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const render = ({ sky, cesium }) => {
  sky.atmosphereRayleighCoefficient = new cesium.Cartesian3(3.5e-6, 13.0e-6, 28.4e-6)
  sky.atmosphereLightIntensity = 10
  sky.brightnessShift = 0
  sky.saturationShift = 0.1
  sky.hueShift = 0
}

export default render
