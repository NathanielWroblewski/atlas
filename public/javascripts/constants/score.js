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
} from './config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

export const MAX_SCORE_LENGTH = 6
export const MAX_QUESTION_POINTS = 1000
export const MAX_MISS_POINTS = 900

// Distance at which a miss is worth ~37% of MAX_MISS_SCORE
export const COUNTRY_FALLOFF_KM = 1500
export const STATE_FALLOFF_KM = 400
export const CAPITAL_FALLOFF_KM = 600
export const OCEAN_FALLOFF_KM = 100
export const SEA_FALLOFF_KM = 100
export const AIRPORT_FALLOFF_KM = 600

export const REGION_CLOSE_ENOUGH = 100
export const POINT_CLOSE_ENOUGH = 100

export const FALLOFF_KM = {
  [SO_COUNTRIES]: COUNTRY_FALLOFF_KM,
  [SO_STATES]: STATE_FALLOFF_KM,
  [SO_COUNTRY_CAPITALS]: CAPITAL_FALLOFF_KM,
  [SO_STATE_CAPITALS]: CAPITAL_FALLOFF_KM,
  [SO_OCEANS]: OCEAN_FALLOFF_KM,
  [SO_SEAS]: SEA_FALLOFF_KM,
  [SO_AIRPORTS]: AIRPORT_FALLOFF_KM,
  [SO_CITIES_POP_1M]: CAPITAL_FALLOFF_KM,
  [SO_CITIES_POP_250K]: CAPITAL_FALLOFF_KM,
  [SO_CITIES_POP_50K]: CAPITAL_FALLOFF_KM,
}
