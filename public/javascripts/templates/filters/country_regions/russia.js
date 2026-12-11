import {
  FILTER_RUSSIA,
  FILTER_CENTRAL_RUSSIA,
  FILTER_NORTHWESTERN_RUSSIA,
  FILTER_SOUTHERN_RUSSIA,
  FILTER_NORTH_CAUCASIAN_RUSSIA,
  FILTER_VOLGA_RUSSIA,
  FILTER_URAL_RUSSIA,
  FILTER_SIBERIAN_RUSSIA,
  FILTER_FAR_EASTERN_RUSSIA,
} from '../../../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any region', value: FILTER_RUSSIA },
  { name: 'N.W. Russia', value: FILTER_NORTHWESTERN_RUSSIA },
  { name: 'Ural Russia', value: FILTER_URAL_RUSSIA },
  { name: 'Siberian Russia', value: FILTER_SIBERIAN_RUSSIA },
  { name: 'Far Eastern Russia', value: FILTER_FAR_EASTERN_RUSSIA },
  { name: 'Central Russia', value: FILTER_CENTRAL_RUSSIA },
  { name: 'Volga Russia', value: FILTER_VOLGA_RUSSIA },
  { name: 'S. Russia', value: FILTER_SOUTHERN_RUSSIA },
  { name: 'N. Caucasian Russia', value: FILTER_NORTH_CAUCASIAN_RUSSIA },
]
const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render

