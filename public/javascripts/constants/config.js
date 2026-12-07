// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

// Solution Types
export const ST_PINPOINT = 'pinpoint'
export const ST_NAME = 'name'

// Solution Objects
export const SO_COUNTRIES = 'countries'
export const SO_STATES = 'states'
export const SO_COUNTRY_CAPITALS = 'country_capitals'
export const SO_STATE_CAPITALS = 'state_capitals'
export const SO_OCEANS = 'oceans'
export const SO_SEAS = 'seas'
export const SO_AIRPORTS = 'airports'

export const SO_POINTS = [SO_COUNTRY_CAPITALS, SO_STATE_CAPITALS, SO_AIRPORTS]
export const SO_REGIONS = [SO_COUNTRIES, SO_STATES, SO_OCEANS, SO_SEAS]

// FILTERS
export const FILTER_NONE = 'none'
export const FILTER_AFRICA = 'africa'
export const FILTER_ASIA = 'asia'
export const FILTER_EUROPE = 'europe'
export const FILTER_NORTH_AMERICA = 'north_america'
export const FILTER_OCEANIA = 'oceania'
export const FILTER_SOUTH_AMERICA = 'south_america'

// SHOW BORDERS
export const SHOW_BORDERS = 'show_borders'
export const HIDE_BORDERS = 'hide_borders'

export const RANDOM_ORDER = 'random'
export const ALPHABETICAL_ORDER = 'alphabetical'
export const STATIC_DAILY_ORDER = 'static_daily'

export const ALL_SOLUTION_TYPES = [
  ST_PINPOINT,
  ST_NAME,
]

export const ALL_SOLUTION_OBJECTS = [
  SO_COUNTRIES,
  SO_STATES,
  SO_COUNTRY_CAPITALS,
  SO_STATE_CAPITALS,
  SO_OCEANS,
  SO_SEAS,
  SO_AIRPORTS,
]

export const ALL_FILTERS = [
  FILTER_NONE,
  FILTER_AFRICA,
  FILTER_ASIA,
  FILTER_EUROPE,
  FILTER_NORTH_AMERICA,
  FILTER_OCEANIA,
  FILTER_SOUTH_AMERICA,
]

export const ALL_BORDER_OPTIONS = [
  SHOW_BORDERS,
  HIDE_BORDERS,
]

export const ALL_SEQUENCING_OPTIONS = [
  RANDOM_ORDER,
  ALPHABETICAL_ORDER,
  STATIC_DAILY_ORDER,
]

export const ALL_QUANTITY_OPTIONS = [5, 10, 25, Infinity]
