import SEAS_GEOJSON from '../data/seas.slim.geojson' with { type: 'json' }
import {
  FILTER_NONE,
  FILTER_AFRICA,
  FILTER_ASIA,
  FILTER_EUROPE,
  FILTER_NORTH_AMERICA,
  FILTER_OCEANIA,
  FILTER_SOUTH_AMERICA,
} from './config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const MAP_CONTINENT_TO_SEA_NAMES = SEAS_GEOJSON.features.reduce((memo, sea) => {
  const names = memo[sea.properties.continent] ||= []

  names.push(sea.properties.name_en)

  return memo
}, {}) 

export const MAP_FILTER_TO_SEAS_PROMPT = {
  [FILTER_AFRICA]: MAP_CONTINENT_TO_SEA_NAMES.Africa,
  [FILTER_ASIA]: MAP_CONTINENT_TO_SEA_NAMES.Asia,
  [FILTER_EUROPE]: MAP_CONTINENT_TO_SEA_NAMES.Europe,
  [FILTER_NORTH_AMERICA]: MAP_CONTINENT_TO_SEA_NAMES['North America'],
  [FILTER_OCEANIA]: MAP_CONTINENT_TO_SEA_NAMES.Oceania,
  [FILTER_SOUTH_AMERICA]: MAP_CONTINENT_TO_SEA_NAMES['South America'],
  [FILTER_NONE]: [ 
    ...MAP_CONTINENT_TO_SEA_NAMES.Africa,
    ...MAP_CONTINENT_TO_SEA_NAMES.Asia,
    ...MAP_CONTINENT_TO_SEA_NAMES.Europe,
    ...MAP_CONTINENT_TO_SEA_NAMES['North America'],
    ...MAP_CONTINENT_TO_SEA_NAMES.Oceania,
    ...MAP_CONTINENT_TO_SEA_NAMES['South America'],
    ...MAP_CONTINENT_TO_SEA_NAMES['Antarctica'],
  ]
}
