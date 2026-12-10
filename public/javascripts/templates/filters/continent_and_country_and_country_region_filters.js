import {
  FILTER_NONE,
  FILTER_ASIA,
  FILTER_NORTH_AMERICA,
  // country-specific filters
  FILTER_AUSTRALIA,
  FILTER_BRAZIL,
  FILTER_CANADA,
  FILTER_CHINA,
  FILTER_INDIA,
  FILTER_INDONESIA,
  FILTER_RUSSIA,
  FILTER_SOUTH_AFRICA,
  FILTER_USA,
} from '../../constants/config.js'
import renderRussianFilters from './country_regions/russia.js'
import renderChineseFilters from './country_regions/china.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const CONTINENT_FILTERS = [
  { name: 'any continent', value: FILTER_NONE },
  { name: 'Asia', value: FILTER_ASIA },
  { name: 'N. America', value: FILTER_NORTH_AMERICA },
]

const COUNTRY_FILTERS = [
  { name: 'Australia', value: FILTER_AUSTRALIA },
  { name: 'Brazil', value: FILTER_BRAZIL },
  { name: 'Canada', value: FILTER_CANADA },
  { name: 'China', value: FILTER_CHINA },
  { name: 'India', value: FILTER_INDIA },
  { name: 'Indonesia', value: FILTER_INDONESIA },
  { name: 'Russia', value: FILTER_RUSSIA },
  { name: 'South Africa', value: FILTER_SOUTH_AFRICA },
  { name: 'USA', value: FILTER_USA },
]

const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`
const CONTINENT_FILTERS_HTML = CONTINENT_FILTERS.reduce((html, option) => html += renderOption(option), '')
const COUNTRY_FILTERS_HTML = COUNTRY_FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => `
  <optgroup label="CONTINENTS">
    ${CONTINENT_FILTERS_HTML}
  </optgroup>
  <optgroup label="COUNTRIES">
    ${COUNTRY_FILTERS_HTML}
  </optgroup>
  <optgroup label="REGIONS OF CHINA">
    ${renderChineseFilters()}
  </optgroup>
  <optgroup label="REGIONS OF RUSSIA">
    ${renderRussianFilters()}
  </optgroup>
`

export default render
