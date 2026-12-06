import {
  MAX_QUESTION_POINTS,
  MAX_MISS_POINTS,
  FALLOFF_KM,
  MAP_CONFIG_TO_TOTAL_QUESTIONS,
  COUNTRY_CLOSE_ENOUGH,
  CAPITAL_CLOSE_ENOUGH,
} from '../constants/score.js'
import {
  SO_COUNTRIES,
  SO_STATES,
  SO_COUNTRY_CAPITALS,
  SO_STATE_CAPITALS,
} from '../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const REGIONS = [SO_COUNTRIES, SO_STATES]
const POINTS = [SO_COUNTRY_CAPITALS, SO_STATE_CAPITALS]

export const scoreDistance = (km, solutionObject) => {
  if (REGIONS.includes(solutionObject) && km === 0) {
    return MAX_QUESTION_POINTS
  }

  if (REGIONS.includes(solutionObject) && km <= COUNTRY_CLOSE_ENOUGH) {
    return MAX_QUESTION_POINTS
  }

  if (POINTS.includes(solutionObject) && km <= CAPITAL_CLOSE_ENOUGH) {
    return MAX_QUESTION_POINTS
  }

  return Math.round(MAX_MISS_POINTS * Math.exp(-km / FALLOFF_KM[solutionObject]))
}

export const padScore = ({ score, solutionObject, filter }) => {
  const perfectScore = MAP_CONFIG_TO_TOTAL_QUESTIONS[solutionObject][filter] * MAX_QUESTION_POINTS
  const maxPlaces = `${perfectScore}`.length
  
  return `${score || 0}`.padStart(maxPlaces, '0')
}
