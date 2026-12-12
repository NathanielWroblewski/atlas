import {
  FILTER_NORTH_AMERICA,
  FILTER_NORTHERN_NORTH_AMERICA,
  FILTER_CENTRAL_NORTH_AMERICA,
  FILTER_CARIBBEAN_NORTH_AMERICA,
} from '../../../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any region', value: FILTER_NORTH_AMERICA },
  { name: 'Northern America', value: FILTER_NORTHERN_NORTH_AMERICA },
  { name: 'Central America', value: FILTER_CENTRAL_NORTH_AMERICA },
  { name: 'the Caribbean', value: FILTER_CARIBBEAN_NORTH_AMERICA },
]

const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render
