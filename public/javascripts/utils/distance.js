// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const cesium = window.Cesium
const C3 = cesium.Cartesian3

// to unit vector from Earth's center
const toVec = ([lon, lat]) => C3.normalize(C3.fromDegrees(lon, lat), new C3())

const cartographicToLonLat = ({ longitude, latitude }) => {
  return [cesium.Math.toDegrees(longitude), cesium.Math.toDegrees(latitude)]
}

// ray-casting / even-odd algorithm, odd-number of crossings -> inside; even -> outside
const ringContains = (ring, [x, y]) => {
  let inside = false

  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]

    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside
    }
  }
  
  return inside
}

const polygonContains = (polygon, point) => {
  if (!ringContains(polygon[0], point)) return false

  for (let i = 1; i < polygon.length; i++) {
    if (ringContains(polygon[i], point)) {
      return false // inside a hole
    }
  }

  return true
}

const polygonsOf = feature => {
  const geometry = feature.geometry

  switch (geometry.type) {
    case 'Polygon': return [geometry.coordinates]
    case 'MultiPolygon': return geometry.coordinates
    default: return []
  }
}

// Nearest point on a great circle segment A->B to point P
// a, b, and p are unit vectors
const nearestOnSegment = (a, b, p) => {
  let best = C3.angleBetween(p, a) <= C3.angleBetween(p, b) ? a : b // closer endpoint
  const n = C3.cross(a, b, new C3())

  if (C3.magnitude(n) > 1e-12) {
    C3.normalize(n, n)

    // Project P onto the plane of the great circle through A and B
    const q = C3.subtract(p, C3.multiplyByScalar(n, C3.dot(p, n), new C3()), new C3())

    if (C3.magnitude(q) > 1e-12) {
      C3.normalize(q, q)

      // Is q between A and B?
      if (
        C3.dot(C3.cross(a, q, new C3()), n) >= 0
        && C3.dot(C3.cross(q, b, new C3()), n) >= 0
        && C3.angleBetween(p, q) < C3.angleBetween(p, best)    
      ) {
        best = q    
      }
    }
  }

  return best
}

const distanceToNearestBorder = (guess, feature) => {
  const polygons = polygonsOf(feature)

  if (polygons.some(polygon => polygonContains(polygon, guess))) {
    return { km: 0, nearest: null }
  }

  const p = toVec(guess)
  let bestVector = null
  let bestAngle = Infinity

  for (const polygon of polygons) {
    for (const ring of polygon) {
      let prev = toVec(ring[0])

      for (let i = 1; i < ring.length; i++) {
        const curr = toVec(ring[i])
        const candidate = nearestOnSegment(p, prev, curr)
        const angle = C3.angleBetween(p, candidate)

        if (angle < bestAngle) {
          bestAngle = angle
          bestVector = candidate
        }

        prev = curr
      }
    }
  }

  // unit vector -> point on the ellipsoid -> lon/lat
  const surface = cesium.Ellipsoid.WGS84.scaleToGeocentricSurface(bestVector, new C3())

  return cesium.Cartographic.fromCartesian(surface)
}

export const getDistance = (guess, feature) => {
  const coords = cesium.Cartographic.fromCartesian(guess)
  const [longitude, latitude] = cartographicToLonLat(coords)
  const nearest = feature.geometry.type === 'Point'
    ? cesium.Cartographic.fromDegrees(feature.geometry.coordinates[0], feature.geometry.coordinates[1])
    : distanceToNearestBorder([longitude, latitude], feature)

  if (nearest.km === 0) {
    return nearest
  }

  // Ellipsoidal distance
  const km = new cesium.EllipsoidGeodesic(
    cesium.Cartographic.fromDegrees(longitude, latitude),
    nearest,
  ).surfaceDistance / 1000

  return { km, nearest: cartographicToLonLat(nearest) }
}
