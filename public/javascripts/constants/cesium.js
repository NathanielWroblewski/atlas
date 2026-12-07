// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

export const MIN_ZOOM = 0
export const MAX_ZOOM = 6 // (2km ≈ 6; 500m ≈ 8)
export const TILE_SIZE = 256
export const CREDIT = 'NASA Blue Marble Dataset'
export const MAX_OVERZOOM = 1.5 // allow zooming in until 1 tile texel = this many screen pixels (1 = never blurry)

export const CLOUD_HEIGHT = 20000     // meters above surface
export const CLOUD_MAX_ALPHA = 0.85   // lower = more minimal
export const CLOUD_SHOW_ABOVE_HEIGHT = 9.0e6 // camera height (m): visible above this
export const CLOUD_HIDE_BELOW_HEIGHT = 5.0e6 // hidden below this
export const CLOUD_DRIFT_DPS  = 0.15  // degrees/sec of slow drift (0 = static)

export const CHANGE_BORDER_RESOLUTION_HEIGHT_THRESHOLD = 1.5e6
export const BORDER_THICKNESS_PX = 1.5
export const NEAR_HIGHLIGHTED_BORDER_THICKNESS_PX = 3
export const FAR_HIGHLIGHTED_BORDER_THICKNESS_PX = 2.5
export const FAR_BORDER_ALTITUDE_METERS = 3000 // below cloud height
