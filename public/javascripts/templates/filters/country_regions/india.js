import {
  FILTER_INDIA,
  FILTER_NORTHERN_INDIA,
  FILTER_WESTERN_INDIA,
  FILTER_SOUTHERN_INDIA,
  FILTER_EASTERN_INDIA,
  FILTER_NORTHEASTERN_INDIA,
  FILTER_CENTRAL_INDIA,
} from '../../../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any region', value: FILTER_INDIA },
  { name: 'N. India', value: FILTER_NORTHERN_INDIA },
  { name: 'N.E. India', value: FILTER_NORTHEASTERN_INDIA },
  { name: 'E. India', value: FILTER_EASTERN_INDIA },
  { name: 'S. India', value: FILTER_SOUTHERN_INDIA },
  { name: 'W. India', value: FILTER_WESTERN_INDIA },
  { name: 'Central India', value: FILTER_CENTRAL_INDIA },
]
const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render

