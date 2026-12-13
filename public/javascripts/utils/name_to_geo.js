import COUNTRIES_GEOJSON from '../data/countries.slim.geojson' with { type: 'json' }
import STATES_GEOJSON from '../data/states.slim.geojson' with { type: 'json' }
import COUNTRY_CAPITALS_GEOJSON from '../data/countries.capitals.slim.geojson' with { type: 'json' }
import STATE_CAPITALS_GEOJSON from '../data/states.capitals.slim.geojson' with { type: 'json' }
import OCEANS_GEOJSON from '../data/oceans.slim.geojson' with { type: 'json' }
import SEAS_GEOJSON from '../data/seas.slim.geojson' with { type: 'json' }
import AIRPORTS_GEOJSON from '../data/airports.slim.geojson' with { type: 'json' }
import CITIES_GEOJSON from '../data/cities.slim.geojson' with { type: 'json' }
import {
  SO_COUNTRIES,
  SO_STATES,
  SO_COUNTRY_CAPITALS,
  SO_STATE_CAPITALS,
  SO_OCEANS,
  SO_SEAS,
  SO_AIRPORTS,
  SO_CITIES_POP_1M,
  SO_CITIES_POP_250K,
  SO_CITIES_POP_50K,
} from '../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const SOLUTION_OBJECT_TO_DATASET = {
  [SO_COUNTRIES]: COUNTRIES_GEOJSON,
  [SO_STATES]: STATES_GEOJSON,
  [SO_COUNTRY_CAPITALS]: COUNTRY_CAPITALS_GEOJSON,
  [SO_STATE_CAPITALS]: STATE_CAPITALS_GEOJSON,
  [SO_OCEANS]: OCEANS_GEOJSON,
  [SO_SEAS]: SEAS_GEOJSON,
  [SO_AIRPORTS]: AIRPORTS_GEOJSON,
  [SO_CITIES_POP_1M]: CITIES_GEOJSON,
  [SO_CITIES_POP_250K]: CITIES_GEOJSON,
  [SO_CITIES_POP_50K]: CITIES_GEOJSON,
}

const SOLUTION_OBJECT_TO_NAME_ATTR = {
  [SO_COUNTRIES]: 'NAME_EN',
  [SO_STATES]: 'name_en',
  [SO_COUNTRY_CAPITALS]: 'name',
  [SO_STATE_CAPITALS]: 'name',
  [SO_OCEANS]: 'name',
  [SO_SEAS]: 'name_en',
  [SO_AIRPORTS]: 'iata_code',
  [SO_CITIES_POP_1M]: 'name',
  [SO_CITIES_POP_250K]: 'name',
  [SO_CITIES_POP_50K]: 'name',
}

export const nameToGeoJSON = (solutionObject, name) => {
  const dataset = SOLUTION_OBJECT_TO_DATASET[solutionObject]
  const nameAttribute = SOLUTION_OBJECT_TO_NAME_ATTR[solutionObject]
  const entityName = name.split(',')[0]
  const adm1name = name.split(', ')[1]
  const country = name.split(', ')[2]

  if ([SO_CITIES_POP_1M, SO_CITIES_POP_250K, SO_CITIES_POP_50K].includes(solutionObject)) {
    return dataset.features.find(entity => {
      return entity.properties[nameAttribute] === entityName && (
        (entity.properties.adm1name === adm1name && entity.properties.country === country)
        || entity.properties.country === adm1name
      )
    })
  }
  return dataset.features.find(entity => entity.properties[nameAttribute] === entityName)
}
