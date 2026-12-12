import {
  FILTER_OCEANIA,
  FILTER_AUSTRALASIA_OCEANIA,
  FILTER_MELANESIA_OCEANIA,
  FILTER_MICRONESIA_OCEANIA,
  FILTER_POLYNESIA_OCEANIA,
} from '../../../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any region', value: FILTER_OCEANIA },
  { name: 'Australasia', value: FILTER_AUSTRALASIA_OCEANIA },
  { name: 'Melanesia', value: FILTER_MELANESIA_OCEANIA },
  { name: 'Micronesia', value: FILTER_MICRONESIA_OCEANIA },
  { name: 'Polynesia', value: FILTER_POLYNESIA_OCEANIA },
]

const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render
