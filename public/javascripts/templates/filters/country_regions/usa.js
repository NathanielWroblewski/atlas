import {
  FILTER_USA,
  FILTER_NORTHEASTERN_USA,
  FILTER_SOUTHERN_USA,
  FILTER_MIDWESTERN_USA,
  FILTER_WESTERN_USA,
} from '../../../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any region', value: FILTER_USA },
  { name: 'N.E. USA', value: FILTER_NORTHEASTERN_USA },
  { name: 'S. USA', value: FILTER_SOUTHERN_USA },
  { name: 'Midwest USA', value: FILTER_MIDWESTERN_USA },
  { name: 'W. USA', value: FILTER_WESTERN_USA },
]
const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render

