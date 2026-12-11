import renderCountryFilters from '../templates/filters/countries.js'
import renderContinentFilters from '../templates/filters/continents.js'
import renderNoSubfilters from '../templates/filters/no_subfilters.js'
import renderAfricaFilters from '../templates/filters/continent_regions/africa.js'
import renderChinaFilters from '../templates/filters/country_regions/china.js'
import renderRussiaFilters from '../templates/filters/country_regions/russia.js'
import selectSubfilter from '../templates/filters/select_subfilter.js'
import {
  SO_STATES,
  SO_STATE_CAPITALS,
  SO_COUNTRIES,
  SO_COUNTRY_CAPITALS,
  FILTER_AFRICA,
  FILTER_CHINA,
  FILTER_RUSSIA,
} from '../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

export const getSolutionObjectFilterTemplate = solutionObject => {
  if ([SO_STATES, SO_STATE_CAPITALS].includes(solutionObject)) {
    return renderCountryFilters()
  }

  return renderContinentFilters()
}

export const getSubfilterTemplate = (solutionObject, filter) => {
  if ([SO_COUNTRIES, SO_COUNTRY_CAPITALS].includes(solutionObject)) {
    switch (filter) {
      case FILTER_AFRICA: return selectSubfilter(renderAfricaFilters())
      default: return renderNoSubfilters()
    }
  }

  if ([SO_STATES, SO_STATE_CAPITALS].includes(solutionObject)) {
    switch (filter) {
      case FILTER_CHINA: return selectSubfilter(renderChinaFilters())
      case FILTER_RUSSIA: return selectSubfilter(renderRussiaFilters())
      default: return renderNoSubfilters()
    }
  }

  return renderNoSubfilters()
}
