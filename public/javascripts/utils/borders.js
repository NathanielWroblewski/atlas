// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

export function* polygonRings (dataSource, time) {
  // clone the array since callers add polyline entities while iterating
  for (const entity of [...dataSource.entities.values]) {
    if (!entity.polygon) continue

    const { positions, holes } = entity.polygon.hierarchy.getValue(time)

    yield positions

    for (const hole of holes) yield hole.positions
  }
}

export const closeRing = positions => [...positions, positions[0]]

export function raiseRing (cesium, ring, altitude) {
  return ring.map(point => {
    const { longitude, latitude } = cesium.Cartographic.fromCartesian(point)

    return cesium.Cartesian3.fromRadians(longitude, latitude, altitude)
  })
}
