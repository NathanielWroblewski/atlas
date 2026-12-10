import renderContinentFilters from './continent_filters.js'
import renderAfricanRegionFilters from './continent_regions/africa.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const render = () => `
  <optgroup label="CONTINENTS">
    ${renderContinentFilters()}
  </optgroup>
  <optgroup label="REGIONS">
    ${renderAfricanRegionFilters()}
  </optgroup>
`

export default render
