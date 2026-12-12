import {
  FILTER_SOUTH_AMERICA,
  FILTER_NORTHERN_SOUTH_AMERICA,
  FILTER_GUIANAS_SOUTH_AMERICA,
  FILTER_WESTERN_SOUTH_AMERICA,
  FILTER_EASTERN_SOUTH_AMERICA,
  FILTER_SOUTHERN_SOUTH_AMERICA,
} from '../../../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any region', value: FILTER_SOUTH_AMERICA },
  { name: 'N. S. America', value: FILTER_NORTHERN_SOUTH_AMERICA },
  { name: 'E. S. America', value: FILTER_EASTERN_SOUTH_AMERICA },
  { name: 'S. S. America', value: FILTER_SOUTHERN_SOUTH_AMERICA },
  { name: 'W. S. America', value: FILTER_WESTERN_SOUTH_AMERICA },
  { name: 'the Guianas', value: FILTER_GUIANAS_SOUTH_AMERICA },
]

const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render
