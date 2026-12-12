import {
  FILTER_ASIA,
  FILTER_NORTHERN_ASIA,
  FILTER_CENTRAL_ASIA,
  FILTER_EASTERN_ASIA,
  FILTER_SOUTHERN_ASIA,
  FILTER_SOUTHEASTERN_ASIA,
  FILTER_WESTERN_ASIA,
} from '../../../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any region', value: FILTER_ASIA },
  { name: 'N. Asia', value: FILTER_NORTHERN_ASIA },
  { name: 'E. Asia', value: FILTER_EASTERN_ASIA },
  { name: 'S. Asia', value: FILTER_SOUTHERN_ASIA },
  { name: 'S.E. Asia', value: FILTER_SOUTHEASTERN_ASIA },
  { name: 'W. Asia', value: FILTER_WESTERN_ASIA },
  { name: 'Central Asia', value: FILTER_CENTRAL_ASIA },
]

const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render
