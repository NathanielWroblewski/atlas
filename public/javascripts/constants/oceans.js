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

const ATLANTIC_OCEAN = 'Atlantic Ocean'
const ARCTIC_OCEAN = 'Arctic Ocean'
const INDIAN_OCEAN = 'Indian Ocean'
const PACIFIC_OCEAN = 'Pacific Ocean'
const SOUTHERN_OCEAN = 'Southern Ocean'

export const MAP_FILTER_TO_OCEANS_PROMPT = {
  [FILTER_AFRICA]: [ATLANTIC_OCEAN, INDIAN_OCEAN],
  [FILTER_ASIA]: [PACIFIC_OCEAN, INDIAN_OCEAN, ARCTIC_OCEAN],
  [FILTER_EUROPE]: [ATLANTIC_OCEAN, ARCTIC_OCEAN],
  [FILTER_NORTH_AMERICA]: [PACIFIC_OCEAN, ATLANTIC_OCEAN, ARCTIC_OCEAN],
  [FILTER_OCEANIA]: [PACIFIC_OCEAN, INDIAN_OCEAN],
  [FILTER_SOUTH_AMERICA]: [PACIFIC_OCEAN, ATLANTIC_OCEAN],
  [FILTER_NONE]: [ 
    ATLANTIC_OCEAN,
    ARCTIC_OCEAN,
    INDIAN_OCEAN,
    PACIFIC_OCEAN,
    SOUTHERN_OCEAN,
  ],
}
