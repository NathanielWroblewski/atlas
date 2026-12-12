import {
  FILTER_EUROPE,
  FILTER_NORTHERN_EUROPE,
  FILTER_WESTERN_EUROPE,
  FILTER_CENTRAL_EUROPE,
  FILTER_SOUTHERN_EUROPE,
  FILTER_SOUTHEASTERN_EUROPE,
  FILTER_EASTERN_EUROPE,
} from '../../../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any region', value: FILTER_EUROPE },
  { name: 'N. Europe', value: FILTER_NORTHERN_EUROPE },
  { name: 'E. Europe', value: FILTER_EASTERN_EUROPE },
  { name: 'S. Europe', value: FILTER_SOUTHERN_EUROPE },
  { name: 'S.E. Europe', value: FILTER_SOUTHEASTERN_EUROPE },
  { name: 'W. Europe', value: FILTER_WESTERN_EUROPE },
  { name: 'Central Europe', value: FILTER_CENTRAL_EUROPE },
]

const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render
