import {
  FILTER_CHINA,
  FILTER_NORTHERN_CHINA,
  FILTER_NORTHEASTERN_CHINA,
  FILTER_NORTHWESTERN_CHINA,
  FILTER_EASTERN_CHINA,
  FILTER_CENTRAL_CHINA,
  FILTER_SOUTHERN_CHINA,
  FILTER_SOUTHWESTERN_CHINA,
} from '../../../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any region', value: FILTER_CHINA },
  { name: 'N. China', value: FILTER_NORTHERN_CHINA },
  { name: 'N.E. China', value: FILTER_NORTHEASTERN_CHINA },
  { name: 'N.W. China', value: FILTER_NORTHWESTERN_CHINA },
  { name: 'E. China', value: FILTER_EASTERN_CHINA },
  { name: 'Central China', value: FILTER_CENTRAL_CHINA },
  { name: 'S. China', value: FILTER_SOUTHERN_CHINA },
  { name: 'S.W. China', value: FILTER_SOUTHWESTERN_CHINA },
]
const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render

