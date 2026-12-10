import STATES_GEOJSON from '../data/states.slim.geojson' with { type: 'json' }
import { MAP_COUNTRY_TO_CONTINENT } from './countries.js'
import {
  FILTER_NONE,
  FILTER_AFRICA,
  FILTER_ASIA,
  FILTER_EUROPE,
  FILTER_NORTH_AMERICA,
  FILTER_OCEANIA,
  FILTER_SOUTH_AMERICA,
  // country filters
  FILTER_AUSTRALIA,
  FILTER_BRAZIL,
  FILTER_CANADA,
  FILTER_CHINA,
  FILTER_INDIA,
  FILTER_INDONESIA,
  FILTER_RUSSIA,
  FILTER_SOUTH_AFRICA,
  FILTER_USA,
} from './config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const MAP_COUNTRY_TO_STATE_NAMES = {}
const MAP_COUNTRY_REGION_TO_STATE_NAMES = {}

const MAP_CONTINENT_TO_STATE_NAMES = STATES_GEOJSON.features.reduce((memo, state) => {
  const country = state.properties.admin === 'China' ? "People's Republic of China" : state.properties.admin
  const continent = MAP_COUNTRY_TO_CONTINENT[country]
  const fullName = `${state.properties.name_en}, ${state.properties.admin}`
  const names = memo[continent] ||= []

  names.push(fullName)

  // build separate mapping on same iteration
  MAP_COUNTRY_TO_STATE_NAMES[state.properties.admin] ||= []
  MAP_COUNTRY_TO_STATE_NAMES[state.properties.admin].push(fullName)

  if (state.properties.country_region) {
    const list = MAP_COUNTRY_REGION_TO_STATE_NAMES[state.properties.country_region] ||= []
    list.push(fullName)
  }

  return memo
}, {})

export const MAP_FILTER_TO_STATES_PROMPT = {
  [FILTER_AFRICA]: MAP_CONTINENT_TO_STATE_NAMES.Africa,
  [FILTER_ASIA]: MAP_CONTINENT_TO_STATE_NAMES.Asia,
  [FILTER_EUROPE]: MAP_CONTINENT_TO_STATE_NAMES.Europe,
  [FILTER_NORTH_AMERICA]: MAP_CONTINENT_TO_STATE_NAMES['North America'],
  [FILTER_OCEANIA]: MAP_CONTINENT_TO_STATE_NAMES.Oceania,
  [FILTER_SOUTH_AMERICA]: MAP_CONTINENT_TO_STATE_NAMES['South America'],
  [FILTER_NONE]: [ 
    ...MAP_CONTINENT_TO_STATE_NAMES.Africa,
    ...MAP_CONTINENT_TO_STATE_NAMES.Asia,
    ...MAP_CONTINENT_TO_STATE_NAMES.Europe,
    ...MAP_CONTINENT_TO_STATE_NAMES['North America'],
    ...MAP_CONTINENT_TO_STATE_NAMES.Oceania,
    ...MAP_CONTINENT_TO_STATE_NAMES['South America'],
  ],
  // country filters
  [FILTER_AUSTRALIA]: MAP_COUNTRY_TO_STATE_NAMES.Australia,
  [FILTER_BRAZIL]: MAP_COUNTRY_TO_STATE_NAMES.Brazil,
  [FILTER_CANADA]: MAP_COUNTRY_TO_STATE_NAMES.Canada,
  [FILTER_CHINA]: MAP_COUNTRY_TO_STATE_NAMES.China,
  [FILTER_INDIA]: MAP_COUNTRY_TO_STATE_NAMES.India,
  [FILTER_INDONESIA]: MAP_COUNTRY_TO_STATE_NAMES.Indonesia,
  [FILTER_RUSSIA]: MAP_COUNTRY_TO_STATE_NAMES.Russia,
  [FILTER_SOUTH_AFRICA]: MAP_COUNTRY_TO_STATE_NAMES['South Africa'],
  [FILTER_USA]: MAP_COUNTRY_TO_STATE_NAMES['United States of America'],

  ...MAP_COUNTRY_REGION_TO_STATE_NAMES,
}
