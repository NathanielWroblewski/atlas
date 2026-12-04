// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

// path to gdal2tiles output
export const TILE_URL_TEMPLATE = 'https://dhyigdzi7m5gx.cloudfront.net/images/blue_marble/2km/tiles/{z}/{x}/{y}.webp'
export const CLOUD_URL = 'https://dhyigdzi7m5gx.cloudfront.net/images/clouds/fair_clouds_4k_rgba.png'; // grayscale equirectangular, white = cloud

export const PIN_SVG = `
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="48" viewBox="0 0 32 48">
    <path d="M16 1C7.72 1 1 7.72 1 16c0 11 15 31 15 31s15-20 15-31C31 7.72 24.28 1 16 1z"
          fill="#e53935" stroke="#000" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="16" cy="16" r="6" fill="#fff" stroke="#000" stroke-width="2"/>
  </svg>
`
export const PIN_IMG = `data:image/svg+xml;base64,${btoa(PIN_SVG)}`
