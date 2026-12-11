import {
  FILTER_NONE,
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

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any countries', value: FILTER_NONE },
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
const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render
