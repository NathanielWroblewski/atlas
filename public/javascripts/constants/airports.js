import AIRPORTS_GEOJSON from '../data/airports.slim.geojson' with { type: 'json' }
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

const MAP_CONTINENT_TO_AIRPORT_NAMES = AIRPORTS_GEOJSON.features.reduce((memo, airport) => {
  const names = memo[airport.properties.continent] ||= []
  const iata = airport.properties.iata_code
  const gps = airport.properties.gps_code
  const name = airport.properties.name_en.replace('International', '').replace('Airport', '').trim()

  names.push(`${iata}, ${gps}, ${name}`)

  return memo
}, {}) 

export const MAP_FILTER_TO_AIRPORTS_PROMPT = {
  [FILTER_AFRICA]: MAP_CONTINENT_TO_AIRPORT_NAMES.Africa,
  [FILTER_ASIA]: MAP_CONTINENT_TO_AIRPORT_NAMES.Asia,
  [FILTER_EUROPE]: MAP_CONTINENT_TO_AIRPORT_NAMES.Europe,
  [FILTER_NORTH_AMERICA]: MAP_CONTINENT_TO_AIRPORT_NAMES['North America'],
  [FILTER_OCEANIA]: MAP_CONTINENT_TO_AIRPORT_NAMES.Oceania,
  [FILTER_SOUTH_AMERICA]: MAP_CONTINENT_TO_AIRPORT_NAMES['South America'],
  [FILTER_NONE]: [ 
    ...MAP_CONTINENT_TO_AIRPORT_NAMES.Africa,
    ...MAP_CONTINENT_TO_AIRPORT_NAMES.Asia,
    ...MAP_CONTINENT_TO_AIRPORT_NAMES.Europe,
    ...MAP_CONTINENT_TO_AIRPORT_NAMES['North America'],
    ...MAP_CONTINENT_TO_AIRPORT_NAMES.Oceania,
    ...MAP_CONTINENT_TO_AIRPORT_NAMES['South America'],
  ]
}
