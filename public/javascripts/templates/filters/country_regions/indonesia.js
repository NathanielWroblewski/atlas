import {
  FILTER_INDONESIA,
  FILTER_JAVA_INDONESIA,
  FILTER_SUMATRA_INDONESIA,
  FILTER_KALIMANTAN_INDONESIA,
  FILTER_SULAWESI_INDONESIA,
  FILTER_NUSA_TENGGARA_INDONESIA,
  FILTER_MALUKU_ISLANDS_INDONESIA,
  FILTER_PAPUA_INDONESIA,
} from '../../../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const FILTERS = [
  { name: 'any region', value: FILTER_INDONESIA },
  { name: 'Java', value: FILTER_JAVA_INDONESIA },
  { name: 'Sumatra', value: FILTER_SUMATRA_INDONESIA },
  { name: 'Kalimantan', value: FILTER_KALIMANTAN_INDONESIA },
  { name: 'Sulawesi', value: FILTER_SULAWESI_INDONESIA },
  { name: 'Nusa Tenggara', value: FILTER_NUSA_TENGGARA_INDONESIA },
  { name: 'Maluku Islands', value: FILTER_MALUKU_ISLANDS_INDONESIA },
  { name: 'Papua', value: FILTER_PAPUA_INDONESIA },
]
const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')

const render = () => FILTERS_HTML

export default render

