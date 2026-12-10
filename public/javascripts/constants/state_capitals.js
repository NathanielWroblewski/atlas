import STATE_CAPITALS_GEOJSON from '../data/states.capitals.slim.geojson' with { type: 'json' }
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

const MAP_NONSTANDARD_COUNTRY_NAME_TO_STANDARD_COUNTRY_NAME = {
  'Vatican': 'Vatican City',
  'eSwatini': 'Eswatini',
  'Antigua and Barbuda': 'Antigua',
  'Guinea Bissau': 'Guinea-Bissau',
  'Congo (Brazzaville)': 'Democratic Republic of the Congo',
  'Congo (Kinshasa)': 'Democratic Republic of the Congo',
  'Bosnia and Herzegovina': 'Federation of Bosnia and Herzegovina',
  'Sao Tome and Principe': 'São Tomé and Príncipe',
  'Czechia': 'Czech Republic',
  'Belgium': 'Brussels Capital Region',
  'United Kingdom': 'England',
  'China': "People's Republic of China",
}

const MAP_NONSTANDARD_COUNTRY_NAME_TO_FORMATTED_COUNTRY_NAME = {
  'Congo (Kinshasa)': 'Congo',
  'Congo (Brazzaville)': 'Congo',
  'eSwatini': 'Eswatini',
}

const MAP_COUNTRY_TO_STATE_NAMES = {}
const MAP_COUNTRY_REGION_TO_STATE_NAMES = {}

const MAP_CONTINENT_TO_STATE_CAPITALS = STATE_CAPITALS_GEOJSON.features.reduce((memo, capital) => {
  const country = MAP_NONSTANDARD_COUNTRY_NAME_TO_STANDARD_COUNTRY_NAME[capital.properties.adm0name]
    || capital.properties.adm0name
  const continent = MAP_COUNTRY_TO_CONTINENT[country]
  const formattedCountry = MAP_NONSTANDARD_COUNTRY_NAME_TO_FORMATTED_COUNTRY_NAME[capital.properties.adm0name]
    || capital.properties.adm0name
  const fullName = `${capital.properties.name}, ${capital.properties.adm1name}, ${formattedCountry}`
  const names = memo[continent] ||= []

  names.push(fullName)

  // build separate mapping on same iteration
  MAP_COUNTRY_TO_STATE_NAMES[capital.properties.adm0name] ||= []
  MAP_COUNTRY_TO_STATE_NAMES[capital.properties.adm0name].push(fullName)

  // separate mapping for country region filters
  if (capital.properties.country_region) {
    const list = MAP_COUNTRY_REGION_TO_STATE_NAMES[capital.properties.country_region] ||= []
    list.push(fullName)
  }

  return memo
}, {})

export const MAP_FILTER_TO_STATE_CAPITALS_PROMPT = {
  [FILTER_AFRICA]: MAP_CONTINENT_TO_STATE_CAPITALS.Africa,
  [FILTER_ASIA]: MAP_CONTINENT_TO_STATE_CAPITALS.Asia,
  [FILTER_EUROPE]: MAP_CONTINENT_TO_STATE_CAPITALS.Europe,
  [FILTER_NORTH_AMERICA]: MAP_CONTINENT_TO_STATE_CAPITALS['North America'],
  [FILTER_OCEANIA]: MAP_CONTINENT_TO_STATE_CAPITALS.Oceania,
  [FILTER_SOUTH_AMERICA]: MAP_CONTINENT_TO_STATE_CAPITALS['South America'],
  [FILTER_NONE]: [ 
    ...MAP_CONTINENT_TO_STATE_CAPITALS.Africa,
    ...MAP_CONTINENT_TO_STATE_CAPITALS.Asia,
    ...MAP_CONTINENT_TO_STATE_CAPITALS.Europe,
    ...MAP_CONTINENT_TO_STATE_CAPITALS['North America'],
    ...MAP_CONTINENT_TO_STATE_CAPITALS.Oceania,
    ...MAP_CONTINENT_TO_STATE_CAPITALS['South America'],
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
  // country region filters
  ...MAP_COUNTRY_REGION_TO_STATE_NAMES,
}
