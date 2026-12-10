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
  // country regions
  FILTER_CENTRAL_RUSSIA,
  FILTER_NORTHWESTERN_RUSSIA,
  FILTER_SOUTHERN_RUSSIA,
  FILTER_NORTH_CAUCASIAN_RUSSIA,
  FILTER_VOLGA_RUSSIA,
  FILTER_URAL_RUSSIA,
  FILTER_SIBERIAN_RUSSIA,
  FILTER_FAR_EASTERN_RUSSIA,
} from './config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const MAP_COUNTRY_TO_STATE_NAMES = {}

const MAP_CONTINENT_TO_STATE_NAMES = STATES_GEOJSON.features.reduce((memo, state) => {
  const country = state.properties.admin === 'China' ? "People's Republic of China" : state.properties.admin
  const continent = MAP_COUNTRY_TO_CONTINENT[country]
  const fullName = `${state.properties.name_en}, ${state.properties.admin}`
  const names = memo[continent] ||= []

  names.push(fullName)

  // build separate mapping on same iteration
  MAP_COUNTRY_TO_STATE_NAMES[state.properties.admin] ||= []
  MAP_COUNTRY_TO_STATE_NAMES[state.properties.admin].push(fullName)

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

  // country region filters
  [FILTER_CENTRAL_RUSSIA]: [
    "Belgorod, Russia",
    "Bryansk, Russia",
    "Ivanovo, Russia",
    "Kaluga, Russia",
    "Kostroma, Russia",
    "Kursk, Russia",
    "Lipetsk, Russia",
    "Moscow, Russia",
    "Oryol, Russia",
    "Ryazan, Russia",
    "Smolensk, Russia",
    "Tambov, Russia",
    "Tula, Russia",
    "Tver, Russia",
    "Vladimir, Russia",
    "Voronezh, Russia",
    "Yaroslavl, Russia",
  ],
  [FILTER_NORTHWESTERN_RUSSIA]: [
    "Arkhangelsk, Russia",
    "Kaliningrad, Russia",
    "Karelia, Russia",
    "Komi Republic, Russia",
    "Leningrad, Russia",
    "Murmansk, Russia",
    "Nenets Autonomous Okrug, Russia",
    "Novgorod, Russia",
    "Pskov, Russia",
    "Saint Petersburg, Russia",
    "Vologda, Russia",
  ],
  [FILTER_SOUTHERN_RUSSIA]: [
    "Autonomous Republic of Crimea, Russia",
    "Republic of Adygea, Russia",
    "Astrakhan, Russia",
    "Republic of Kalmykia, Russia",
    "Krasnodar Krai, Russia",
    "Rostov, Russia",
    "Volgograd, Russia",
    "Sevastopol, Russia",
  ],
  [FILTER_NORTH_CAUCASIAN_RUSSIA]: [
    "Republic of Dagestan, Russia",
    "Republic of Ingushetia, Russia",
    "Kabardino-Balkaria, Russia",
    "Karachay-Cherkess Republic, Russia",
    "Republic of North Ossetia-Alania, Russia",
    "Stavropol Krai, Russia",
    "Chechen Republic, Russia",
  ],
  [FILTER_VOLGA_RUSSIA]: [
    "Bashkortostan, Russia",
    "Kirov, Russia",
    "Mari El Republic, Russia",
    "Republic of Mordovia, Russia",
    "Nizhny Novgorod, Russia",
    "Orenburg, Russia",
    "Penza, Russia",
    "Perm Krai, Russia",
    "Samara, Russia",
    "Saratov, Russia",
    "Republic of Tatarstan, Russia",
    "Udmurt Republic, Russia",
    "Ulyanovsk, Russia",
    "Chuvash Republic, Russia",
  ],
  [FILTER_URAL_RUSSIA]: [
    "Kurgan, Russia",
    "Sverdlovsk, Russia",
    "Tyumen, Russia",
    "Khanty-Mansi Autonomous Okrug, Russia",
    "Chelyabinsk, Russia",
    "Yamalo-Nenets Autonomous Okrug, Russia",
  ],
  [FILTER_SIBERIAN_RUSSIA]: [
    "Altai Republic, Russia",
    "Irkutsk, Russia",
    "Kemerovo, Russia",
    "Krasnoyarsk Krai, Russia",
    "Novosibirsk, Russia",
    "Omsk, Russia",
    "Tomsk, Russia",
    "Tuva Republic, Russia",
    "Republic of Khakassia, Russia",
  ],
  [FILTER_FAR_EASTERN_RUSSIA]: [
    "Amur, Russia",
    "Republic of Buryatia, Russia",
    "Jewish, Russia",
    "Zabaykalsky Krai, Russia",
    "Kamchatka Krai, Russia",
    "Magadan, Russia",
    "Primorsky Krai, Russia",
    "Sakha Republic, Russia",
    "Sakhalin, Russia",
    "Khabarovsk Krai, Russia",
    "Chukotka Autonomous Okrug, Russia",
  ],
}
