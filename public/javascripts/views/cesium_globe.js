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

const render = globe => {
  globe.maximumScreenSpaceError = 1   // default 2; lower = Cesium requests finer tiles sooner
  globe.preloadAncestors = true       // keep coarser parents so there are never holes
  globe.preloadSiblings = true        // fetch neighbors of visible tiles ahead of time
  globe.tileCacheSize = 1500          // keep more tiles in memory to avoid re-fetching
  globe.showGroundAtmosphere = false  // keep true Blue Marble colours
  globe.enableLighting = false
  globe.baseColor = Cesium.Color.BLACK
}
