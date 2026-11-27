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

export const render = sky => {
  sky.atmosphereRayleighCoefficient = new Cesium.Cartesian3(3.5e-6, 13.0e-6, 28.4e-6)
  sky.atmosphereLightIntensity = 10
  sky.brightnessShift = 0
  sky.saturationShift = 0.1
  sky.hueShift = 0
}
