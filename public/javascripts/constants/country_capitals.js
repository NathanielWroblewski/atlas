import COUNTRY_CAPITALS_GEOJSON from '../data/countries.capitals.slim.geojson' with { type: 'json' }
import { MAP_COUNTRY_TO_CONTINENT } from './countries.js'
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

// TODO: Just fix these in the data
const MAP_NONSTANDARD_COUNTRY_NAME_TO_STANDARD_COUNTRY_NAME = {
  'Vatican': 'Vatican City',
  'eSwatini': 'Eswatini',
  'Antigua and Barbuda': 'Antigua',
  'Guinea Bissau': 'Guinea-Bissau',
  'Congo (Brazzaville)': 'Republic of the Congo',
  'Congo (Kinshasa)': 'Democratic Republic of the Congo',
  'Bosnia and Herzegovina': 'Federation of Bosnia and Herzegovina',
  'Sao Tome and Principe': 'São Tomé and Príncipe',
  'Czechia': 'Czech Republic',
  'Belgium': 'Brussels Capital Region',
  'United Kingdom': 'England',
  'China': "People's Republic of China",
}

const MAP_NONSTANDARD_COUNTRY_NAME_TO_FORMATTED_COUNTRY_NAME = {
  'Congo (Kinshasa)': 'DR Congo',
  'Congo (Brazzaville)': 'Rep. of the Congo',
  'eSwatini': 'Eswatini',
}

const MAP_CONTINENT_REGION_TO_COUNTRY_NAMES = {}

const MAP_CONTINENT_TO_COUNTRY_CAPITALS = COUNTRY_CAPITALS_GEOJSON.features.reduce((memo, capital) => {
  const country = MAP_NONSTANDARD_COUNTRY_NAME_TO_STANDARD_COUNTRY_NAME[capital.properties.adm0name]
    || capital.properties.adm0name
  const continent = MAP_COUNTRY_TO_CONTINENT[country]
  const formattedCountry = MAP_NONSTANDARD_COUNTRY_NAME_TO_FORMATTED_COUNTRY_NAME[capital.properties.adm0name]
    || capital.properties.adm0name
  const fullName = `${capital.properties.name}, ${formattedCountry}`
  const names = memo[continent] ||= []

  if (capital.properties.continent_region) {
    MAP_CONTINENT_REGION_TO_COUNTRY_NAMES[capital.properties.continent_region] ||= []
    MAP_CONTINENT_REGION_TO_COUNTRY_NAMES[capital.properties.continent_region].push(fullName)
  }

  names.push(fullName)

  return memo
}, {})

export const MAP_FILTER_TO_COUNTRY_CAPITALS_PROMPT = {
  [FILTER_AFRICA]: MAP_CONTINENT_TO_COUNTRY_CAPITALS.Africa,
  [FILTER_ASIA]: MAP_CONTINENT_TO_COUNTRY_CAPITALS.Asia,
  [FILTER_EUROPE]: MAP_CONTINENT_TO_COUNTRY_CAPITALS.Europe,
  [FILTER_NORTH_AMERICA]: MAP_CONTINENT_TO_COUNTRY_CAPITALS['North America'],
  [FILTER_OCEANIA]: MAP_CONTINENT_TO_COUNTRY_CAPITALS.Oceania,
  [FILTER_SOUTH_AMERICA]: MAP_CONTINENT_TO_COUNTRY_CAPITALS['South America'],
  [FILTER_NONE]: [ 
    ...MAP_CONTINENT_TO_COUNTRY_CAPITALS.Africa,
    ...MAP_CONTINENT_TO_COUNTRY_CAPITALS.Asia,
    ...MAP_CONTINENT_TO_COUNTRY_CAPITALS.Europe,
    ...MAP_CONTINENT_TO_COUNTRY_CAPITALS['North America'],
    ...MAP_CONTINENT_TO_COUNTRY_CAPITALS.Oceania,
    ...MAP_CONTINENT_TO_COUNTRY_CAPITALS['South America'],
  ],
  ...MAP_CONTINENT_REGION_TO_COUNTRY_NAMES,
}
