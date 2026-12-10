import renderContinentAndCountryAndCountryRegionFilters from '../templates/filters/continent_and_country_and_country_region_filters.js'
import renderContinentAndContinentRegionFilters from '../templates/filters/continent_and_continent_region_filters.js'
import renderContinentFilters from '../templates/filters/continent_filters.js'
import {
  SO_STATES,
  SO_STATE_CAPITALS,
  SO_COUNTRIES,
  SO_COUNTRY_CAPITALS,
} from '../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

export const getSolutionObjectFilterTemplate = solutionObject => {
  switch (solutionObject) {
    case SO_STATES:
    case SO_STATE_CAPITALS:
      return renderContinentAndCountryAndCountryRegionFilters()
    case SO_COUNTRIES:
    case SO_COUNTRY_CAPITALS:
      return renderContinentAndContinentRegionFilters()
    default:
      return renderContinentFilters()
  }
}
