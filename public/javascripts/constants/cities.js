import CITIES_GEOJSON from '../data/cities.slim.geojson' with { type: 'json' }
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

const MAP_FILTER_TO_1M_POP_CITIES = {}
const MAP_FILTER_TO_250K_POP_CITIES = {}

const MAP_FILTER_TO_50K_POP_CITIES = CITIES_GEOJSON.features.reduce((memo, city) => {
  const names = memo[city.properties.continent] ||= []
  const region = city.properties.adm1name
    ? `${city.properties.adm1name}, ${city.properties.country}`
    : `${city.properties.country}`
  const name = `${city.properties.name}, ${region}`

  if (city.properties.pop_max >= 1_000_000) {
    MAP_FILTER_TO_1M_POP_CITIES[city.properties.continent] ||= []
    MAP_FILTER_TO_1M_POP_CITIES[city.properties.continent].push(name)
  }

  if (city.properties.pop_max >= 250_000) {
    MAP_FILTER_TO_250K_POP_CITIES[city.properties.continent] ||= []
    MAP_FILTER_TO_250K_POP_CITIES[city.properties.continent].push(name)
  }

  if (city.properties.pop_max >= 50_000) {
    names.push(name)
  }

  return memo
}, {}) 

export const MAP_FILTER_TO_1M_POP_CITIES_PROMPT = {
  ...MAP_FILTER_TO_1M_POP_CITIES,
  [FILTER_NONE]: [ 
    MAP_FILTER_TO_1M_POP_CITIES[FILTER_AFRICA],
    MAP_FILTER_TO_1M_POP_CITIES[FILTER_ASIA],
    MAP_FILTER_TO_1M_POP_CITIES[FILTER_EUROPE],
    MAP_FILTER_TO_1M_POP_CITIES[FILTER_NORTH_AMERICA],
    MAP_FILTER_TO_1M_POP_CITIES[FILTER_OCEANIA],
    MAP_FILTER_TO_1M_POP_CITIES[FILTER_SOUTH_AMERICA],
  ],
}

export const MAP_FILTER_TO_250K_POP_CITIES_PROMPT = {
  ...MAP_FILTER_TO_250K_POP_CITIES,
  [FILTER_NONE]: [ 
    MAP_FILTER_TO_250K_POP_CITIES[FILTER_AFRICA],
    MAP_FILTER_TO_250K_POP_CITIES[FILTER_ASIA],
    MAP_FILTER_TO_250K_POP_CITIES[FILTER_EUROPE],
    MAP_FILTER_TO_250K_POP_CITIES[FILTER_NORTH_AMERICA],
    MAP_FILTER_TO_250K_POP_CITIES[FILTER_OCEANIA],
    MAP_FILTER_TO_250K_POP_CITIES[FILTER_SOUTH_AMERICA],
  ],
}

export const MAP_FILTER_TO_50K_POP_CITIES_PROMPT = {
  ...MAP_FILTER_TO_50K_POP_CITIES,
  [FILTER_NONE]: [ 
    MAP_FILTER_TO_50K_POP_CITIES[FILTER_AFRICA],
    MAP_FILTER_TO_50K_POP_CITIES[FILTER_ASIA],
    MAP_FILTER_TO_50K_POP_CITIES[FILTER_EUROPE],
    MAP_FILTER_TO_50K_POP_CITIES[FILTER_NORTH_AMERICA],
    MAP_FILTER_TO_50K_POP_CITIES[FILTER_OCEANIA],
    MAP_FILTER_TO_50K_POP_CITIES[FILTER_SOUTH_AMERICA],
  ],
}
