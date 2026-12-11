import {
  FILTER_BRAZIL,
  FILTER_NORTHERN_BRAZIL,
  FILTER_NORTHEASTERN_BRAZIL,
  FILTER_CENTRAL_WESTERN_BRAZIL,
  FILTER_SOUTHEASTERN_BRAZIL,
  FILTER_SOUTHERN_BRAZIL,
} from '../../../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any region', value: FILTER_BRAZIL },
  { name: 'N. Brazil', value: FILTER_NORTHERN_BRAZIL },
  { name: 'N.E. Brazil', value: FILTER_NORTHEASTERN_BRAZIL },
  { name: 'S.E. Brazil', value: FILTER_SOUTHEASTERN_BRAZIL },
  { name: 'S. Brazil', value: FILTER_SOUTHERN_BRAZIL },
  { name: 'Central Brazil', value: FILTER_CENTRAL_WESTERN_BRAZIL },
]
const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render

