import COUNTRIES_GEOJSON from '../data/countries.slim.geojson' with { type: 'json' }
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

const MAP_REGION_TO_COUNTRY_NAMES = COUNTRIES_GEOJSON.features.reduce((memo, country) => {
  if (country.properties.continent_region) {
    const names = memo[country.properties.continent_region] ||= []

    names.push(country.properties.NAME_EN)
  }

  return memo
}, {})

const MAP_CONTINENT_TO_COUNTRY_NAMES = COUNTRIES_GEOJSON.features.reduce((memo, country) => {
  const names = memo[country.properties.CONTINENT] ||= []

  names.push(country.properties.NAME_EN)

  return memo
}, {}) 

export const MAP_COUNTRY_TO_CONTINENT = COUNTRIES_GEOJSON.features.reduce((memo, country) => {
  memo[country.properties.NAME_EN] = country.properties.CONTINENT

  return memo
}, {})

export const MAP_FILTER_TO_COUNTRIES_PROMPT = {
  [FILTER_AFRICA]: MAP_CONTINENT_TO_COUNTRY_NAMES.Africa,
  [FILTER_ASIA]: MAP_CONTINENT_TO_COUNTRY_NAMES.Asia,
  [FILTER_EUROPE]: MAP_CONTINENT_TO_COUNTRY_NAMES.Europe,
  [FILTER_NORTH_AMERICA]: MAP_CONTINENT_TO_COUNTRY_NAMES['North America'],
  [FILTER_OCEANIA]: MAP_CONTINENT_TO_COUNTRY_NAMES.Oceania,
  [FILTER_SOUTH_AMERICA]: MAP_CONTINENT_TO_COUNTRY_NAMES['South America'],
  [FILTER_NONE]: [ 
    ...MAP_CONTINENT_TO_COUNTRY_NAMES.Africa,
    ...MAP_CONTINENT_TO_COUNTRY_NAMES.Asia,
    ...MAP_CONTINENT_TO_COUNTRY_NAMES.Europe,
    ...MAP_CONTINENT_TO_COUNTRY_NAMES['North America'],
    ...MAP_CONTINENT_TO_COUNTRY_NAMES.Oceania,
    ...MAP_CONTINENT_TO_COUNTRY_NAMES['South America'],
  ],
  ...MAP_REGION_TO_COUNTRY_NAMES,
}
