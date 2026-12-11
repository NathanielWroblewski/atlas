import {
  FILTER_NONE,
  FILTER_AFRICA,
  FILTER_ASIA,
  FILTER_EUROPE,
  FILTER_NORTH_AMERICA,
  FILTER_OCEANIA,
  FILTER_SOUTH_AMERICA,
} from '../../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any continent', value: FILTER_NONE },
  { name: 'Africa', value: FILTER_AFRICA },
  { name: 'Asia', value: FILTER_ASIA },
  { name: 'Europe', value: FILTER_EUROPE },
  { name: 'N. America', value: FILTER_NORTH_AMERICA },
  { name: 'Oceania', value: FILTER_OCEANIA },
  { name: 'S. America', value: FILTER_SOUTH_AMERICA },
]
const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render
