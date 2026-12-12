import renderCountryFilters from '../templates/filters/countries.js'
import renderContinentFilters from '../templates/filters/continents.js'
import renderNoSubfilters from '../templates/filters/no_subfilters.js'
import renderAfricaFilters from '../templates/filters/continent_regions/africa.js'
import renderAsiaFilters from '../templates/filters/continent_regions/asia.js'
import renderEuropeFilters from '../templates/filters/continent_regions/europe.js'
import renderNorthAmericaFilters from '../templates/filters/continent_regions/north_america.js'
import renderOceaniaFilters from '../templates/filters/continent_regions/oceania.js'
import renderSouthAmericaFilters from '../templates/filters/continent_regions/south_america.js'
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
  FILTER_ASIA,
  FILTER_EUROPE,
  FILTER_NORTH_AMERICA,
  FILTER_OCEANIA,
  FILTER_SOUTH_AMERICA,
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

const valueOf = value => `value="${value}"`

export const getSubfilterTemplate = (solutionObject, filter) => {
  if ([SO_COUNTRIES, SO_COUNTRY_CAPITALS].includes(solutionObject)) {
    switch (filter) {
      case FILTER_AFRICA: return selectSubfilter(renderAfricaFilters())
      case FILTER_ASIA: return selectSubfilter(renderAsiaFilters())
      case FILTER_EUROPE: return selectSubfilter(renderEuropeFilters())
      case FILTER_NORTH_AMERICA: return selectSubfilter(renderNorthAmericaFilters())
      case FILTER_OCEANIA: return selectSubfilter(renderOceaniaFilters())
      case FILTER_SOUTH_AMERICA: return selectSubfilter(renderSouthAmericaFilters())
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
      case FILTER_AFRICA: return !subfilterHtml.includes(valueOf(FILTER_AFRICA))
      case FILTER_ASIA: return !subfilterHtml.includes(valueOf(FILTER_ASIA))
      case FILTER_EUROPE: return !subfilterHtml.includes(valueOf(FILTER_EUROPE))
      case FILTER_NORTH_AMERICA: return !subfilterHtml.includes(valueOf(FILTER_NORTH_AMERICA))
      case FILTER_OCEANIA: return !subfilterHtml.includes(valueOf(FILTER_OCEANIA))
      case FILTER_SOUTH_AMERICA: return !subfilterHtml.includes(valueOf(FILTER_SOUTH_AMERICA))
      default: return true
    }
  }

  if (isStateLike) {
    switch (filter) {
      case FILTER_BRAZIL: return !subfilterHtml.includes(valueOf(FILTER_BRAZIL))
      case FILTER_CHINA: return !subfilterHtml.includes(valueOf(FILTER_CHINA))
      case FILTER_INDIA: return !subfilterHtml.includes(valueOf(FILTER_INDIA))
      case FILTER_INDONESIA: return !subfilterHtml.includes(valueOf(FILTER_INDONESIA))
      case FILTER_RUSSIA: return !subfilterHtml.includes(valueOf(FILTER_RUSSIA))
      case FILTER_USA: return !subfilterHtml.includes(valueOf(FILTER_USA))
      default: return true
    }
  }

  return true
}
