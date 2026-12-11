import {
  FILTER_AFRICA,
  FILTER_NORTHERN_AFRICA,
  FILTER_EASTERN_AFRICA,
  FILTER_SOUTHERN_AFRICA,
  FILTER_WESTERN_AFRICA,
  FILTER_CENTRAL_AFRICA,
} from '../../../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any region', value: FILTER_AFRICA },
  { name: 'N. Africa', value: FILTER_NORTHERN_AFRICA },
  { name: 'E. Africa', value: FILTER_EASTERN_AFRICA },
  { name: 'S. Africa', value: FILTER_SOUTHERN_AFRICA },
  { name: 'W. Africa', value: FILTER_WESTERN_AFRICA },
  { name: 'Central Africa', value: FILTER_CENTRAL_AFRICA },
]

const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render
