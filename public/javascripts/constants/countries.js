import COUNTRIES_GEOJSON from '../data/countries.slim.geojson' with { type: 'json' }
import {
  FILTER_NONE,
  FILTER_AFRICA,
  FILTER_ASIA,
  FILTER_EUROPE,
  FILTER_NORTH_AMERICA,
  FILTER_OCEANIA,
  FILTER_SOUTH_AMERICA,
  // Region filters
  FILTER_NORTHERN_AFRICA,
  FILTER_EASTERN_AFRICA,
  FILTER_SOUTHERN_AFRICA,
  FILTER_WESTERN_AFRICA,
  FILTER_CENTRAL_AFRICA,
} from './config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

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
  // TODO: Add regions to the data instead of the code
  // Regional
  [FILTER_NORTHERN_AFRICA]: [
    'Algeria',
    'Egypt',
    'Libya',
    'Madeira',
    'Morocco',
    'Sudan',
    'Tunisia',
    'Western Sahara',
  ],
  [FILTER_EASTERN_AFRICA]: [
    'Burundi',
    'Comoros',
    'Djibouti',
    'Eritrea',
    'Ethiopia',
    'French Southern and Antarctic Lands',
    'Kenya',
    'Madagascar',
    'Malawi',
    'Mauritius',
    'Mayotte',
    'Mozambique',
    'Réunion',
    'Rwanda',
    'Seychelles',
    'Somalia',
    'Somaliland',
    'South Sudan',
    'Tanzania',
    'Uganda',
    'Zambia',
    'Zanzibar',
    'Zimbabwe',
  ],
  [FILTER_SOUTHERN_AFRICA]: [
    'Botswana',
    'Eswatini',
    'Lesotho',
    'Namibia',
    'South Africa',
  ],
  [FILTER_WESTERN_AFRICA]: [
    'Benin',
    'Burkina Faso',
    'Cape Verde',
    'The Gambia',
    'Ghana',
    'Guinea',
    'Guinea-Bissau',
    'Ivory Coast',
    'Liberia',
    'Mali',
    'Mauritania',
    'Niger',
    'Nigeria',
    'Saint Helena',
    'Senegal',
    'Sierra Leone',
    'Togo',
  ],
  [FILTER_CENTRAL_AFRICA]: [
    'Angola',
    'Cameroon',
    'Central African Republic',
    'Chad',
    'Republic of the Congo',
    'Democratic Republic of the Congo',
    'Equatorial Guinea',
    'Gabon',
    'São Tomé and Príncipe',
  ],
}
