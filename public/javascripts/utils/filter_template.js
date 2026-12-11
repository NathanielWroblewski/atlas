import renderCountryFilters from '../templates/filters/countries.js'
import renderContinentFilters from '../templates/filters/continents.js'
import renderNoSubfilters from '../templates/filters/no_subfilters.js'
import renderAfricaFilters from '../templates/filters/continent_regions/africa.js'
import renderBrazilFilters from '../templates/filters/country_regions/brazil.js'
import renderChinaFilters from '../templates/filters/country_regions/china.js'
import renderIndiaFilters from '../templates/filters/country_regions/india.js'
import renderIndonesiaFilters from '../templates/filters/country_regions/indonesia.js'
import renderRussiaFilters from '../templates/filters/country_regions/russia.js'
import renderUsaFilters from '../templates/filters/country_regions/usa.js'
import selectSubfilter from '../templates/filters/select_subfilter.js'
import {
  SO_STATES,
  SO_STATE_CAPITALS,
  SO_COUNTRIES,
  SO_COUNTRY_CAPITALS,
  FILTER_AFRICA,
  FILTER_NORTH_AMERICA,
  FILTER_AUSTRALIA,
  FILTER_BRAZIL,
  FILTER_CHINA,
  FILTER_INDIA,
  FILTER_INDONESIA,
  FILTER_RUSSIA,
  FILTER_USA,
} from '../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

export const getSolutionObjectFilterTemplate = solutionObject => {
  return [SO_STATES, SO_STATE_CAPITALS].includes(solutionObject)
    ? renderCountryFilters()
    : renderContinentFilters()
}

export const shouldRenderFilterTemplate = ({ solutionObject, element }) => {
  const isStateLike = [SO_STATES, SO_STATE_CAPITALS].includes(solutionObject)
  const hasCountryFilter = element.innerHTML.includes(FILTER_AUSTRALIA)
  const hasContinentFilter = element.innerHTML.includes(FILTER_NORTH_AMERICA)
  
  return (isStateLike && !hasCountryFilter) || (!isStateLike && !hasContinentFilter)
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
      case FILTER_BRAZIL: return selectSubfilter(renderBrazilFilters())
      case FILTER_CHINA: return selectSubfilter(renderChinaFilters())
      case FILTER_INDIA: return selectSubfilter(renderIndiaFilters())
      case FILTER_INDONESIA: return selectSubfilter(renderIndonesiaFilters())
      case FILTER_RUSSIA: return selectSubfilter(renderRussiaFilters())
      case FILTER_USA: return selectSubfilter(renderUsaFilters())
      default: return renderNoSubfilters()
    }
  }

  return renderNoSubfilters()
}

export const shouldRenderSubfilterTemplate = ({ solutionObject, filter, element }) => {
  const isStateLike = [SO_STATES, SO_STATE_CAPITALS].includes(solutionObject)
  const isCountryLike = [SO_COUNTRIES, SO_COUNTRY_CAPITALS].includes(solutionObject)
  const subfilterHtml = element.innerHTML

  if (isCountryLike) {
    switch (filter) {
      case FILTER_AFRICA: return !subfilterHtml.includes(FILTER_AFRICA)
      default: return true
    }
  }

  if (isStateLike) {
    switch (filter) {
      case FILTER_BRAZIL: return !subfilterHtml.includes(FILTER_BRAZIL)
      case FILTER_CHINA: return !subfilterHtml.includes(FILTER_CHINA)
      case FILTER_INDIA: return !subfilterHtml.includes(FILTER_INDIA)
      case FILTER_INDONESIA: return !subfilterHtml.includes(FILTER_INDONESIA)
      case FILTER_RUSSIA: return !subfilterHtml.includes(FILTER_RUSSIA)
      case FILTER_USA: return !subfilterHtml.includes(FILTER_USA)
      default: return true
    }
  }

  return true
}
