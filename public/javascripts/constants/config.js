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
export const SO_CITIES_POP_1M = 'cities_pop_1m'
export const SO_CITIES_POP_250K = 'cities_pop_250k'
export const SO_CITIES_POP_50K = 'cities_pop_50k'

export const SO_POINTS = [
  SO_COUNTRY_CAPITALS,
  SO_STATE_CAPITALS,
  SO_AIRPORTS,
  SO_CITIES_POP_1M,
  SO_CITIES_POP_250K,
  SO_CITIES_POP_50K,
]
export const SO_REGIONS = [SO_COUNTRIES, SO_STATES, SO_OCEANS, SO_SEAS]

// CONTINENT FILTERS
export const FILTER_NONE = 'none'
export const FILTER_AFRICA = 'africa'
export const FILTER_ASIA = 'asia'
export const FILTER_EUROPE = 'europe'
export const FILTER_NORTH_AMERICA = 'north_america'
export const FILTER_OCEANIA = 'oceania'
export const FILTER_SOUTH_AMERICA = 'south_america'

// CONTINENT REGION FILTERS
export const FILTER_NORTHERN_AFRICA = 'northern_africa'
export const FILTER_EASTERN_AFRICA = 'eastern_africa'
export const FILTER_SOUTHERN_AFRICA = 'southern_africa'
export const FILTER_WESTERN_AFRICA = 'western_africa'
export const FILTER_CENTRAL_AFRICA = 'central_africa'

export const FILTER_NORTHERN_ASIA = 'northern_asia'
export const FILTER_CENTRAL_ASIA = 'central_asia'
export const FILTER_EASTERN_ASIA = 'eastern_asia'
export const FILTER_SOUTHERN_ASIA = 'southern_asia'
export const FILTER_SOUTHEASTERN_ASIA = 'southeastern_asia'
export const FILTER_WESTERN_ASIA = 'western_asia'

export const FILTER_NORTHERN_EUROPE = 'northern_europe'
export const FILTER_WESTERN_EUROPE = 'western_europe'
export const FILTER_CENTRAL_EUROPE = 'central_europe'
export const FILTER_SOUTHERN_EUROPE = 'southern_europe'
export const FILTER_SOUTHEASTERN_EUROPE = 'southeastern_europe'
export const FILTER_EASTERN_EUROPE = 'eastern_europe'

export const FILTER_NORTHERN_NORTH_AMERICA = 'northern_north_america'
export const FILTER_CENTRAL_NORTH_AMERICA = 'central_north_america'
export const FILTER_CARIBBEAN_NORTH_AMERICA = 'caribbean_north_america'

export const FILTER_AUSTRALASIA_OCEANIA = 'australasia_oceania'
export const FILTER_MELANESIA_OCEANIA = 'melanesia_oceania'
export const FILTER_MICRONESIA_OCEANIA = 'micronesia_oceania'
export const FILTER_POLYNESIA_OCEANIA = 'polynesia_oceania'

export const FILTER_NORTHERN_SOUTH_AMERICA = 'northern_south_america'
export const FILTER_GUIANAS_SOUTH_AMERICA = 'guianas_south_america'
export const FILTER_WESTERN_SOUTH_AMERICA = 'western_south_america'
export const FILTER_EASTERN_SOUTH_AMERICA = 'eastern_south_america'
export const FILTER_SOUTHERN_SOUTH_AMERICA = 'southern_south_america'

// COUNTRY FILTERS (for state, state capital solution objects)
export const FILTER_AUSTRALIA = 'australia'
export const FILTER_BRAZIL = 'brazil'
export const FILTER_CANADA = 'canada'
export const FILTER_CHINA = 'china'
export const FILTER_INDIA = 'india'
export const FILTER_INDONESIA = 'indonesia'
export const FILTER_RUSSIA = 'russia'
export const FILTER_SOUTH_AFRICA = 'south_africa'
export const FILTER_USA = 'usa'

// COUNTRY REGION FILTERS
export const FILTER_CENTRAL_RUSSIA = 'central_russia'
export const FILTER_NORTHWESTERN_RUSSIA = 'northwestern_russia'
export const FILTER_SOUTHERN_RUSSIA = 'southern_russia'
export const FILTER_NORTH_CAUCASIAN_RUSSIA = 'north_caucasian_russia'
export const FILTER_VOLGA_RUSSIA = 'volga_russia'
export const FILTER_URAL_RUSSIA = 'ural_russia'
export const FILTER_SIBERIAN_RUSSIA = 'siberian_russia'
export const FILTER_FAR_EASTERN_RUSSIA = 'far_eastern_russia'

export const FILTER_NORTHERN_CHINA = 'northern_china'
export const FILTER_NORTHEASTERN_CHINA = 'northeastern_china'
export const FILTER_NORTHWESTERN_CHINA = 'northwestern_china'
export const FILTER_EASTERN_CHINA = 'eastern_china'
export const FILTER_CENTRAL_CHINA = 'central_china'
export const FILTER_SOUTHERN_CHINA = 'southern_china'
export const FILTER_SOUTHWESTERN_CHINA = 'southwestern_china'

export const FILTER_NORTHEASTERN_USA = 'northeast_usa'
export const FILTER_SOUTHERN_USA = 'south_usa'
export const FILTER_MIDWESTERN_USA = 'midwest_usa'
export const FILTER_WESTERN_USA = 'west_usa'

export const FILTER_JAVA_INDONESIA = 'java_indonesia'
export const FILTER_SUMATRA_INDONESIA = 'sumatra_indonesia'
export const FILTER_KALIMANTAN_INDONESIA = 'kalimantan_indonesia'
export const FILTER_SULAWESI_INDONESIA = 'sulawesi_indonesia'
export const FILTER_NUSA_TENGGARA_INDONESIA = 'nusa_tenggara_indonesia'
export const FILTER_MALUKU_ISLANDS_INDONESIA = 'maluku_islands_indonesia'
export const FILTER_PAPUA_INDONESIA = 'papua_indonesia'

export const FILTER_NORTHERN_BRAZIL = 'northern_brazil'
export const FILTER_NORTHEASTERN_BRAZIL = 'northeastern_brazil'
export const FILTER_CENTRAL_WESTERN_BRAZIL = 'central_western_brazil'
export const FILTER_SOUTHEASTERN_BRAZIL = 'southeastern_brazil'
export const FILTER_SOUTHERN_BRAZIL = 'southern_brazil'

export const FILTER_NORTHERN_INDIA = 'northern_india'
export const FILTER_WESTERN_INDIA = 'western_india'
export const FILTER_SOUTHERN_INDIA = 'southern_india'
export const FILTER_EASTERN_INDIA = 'eastern_india'
export const FILTER_NORTHEASTERN_INDIA = 'northeastern_india'
export const FILTER_CENTRAL_INDIA = 'central_india'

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
  SO_CITIES_POP_1M,
  SO_CITIES_POP_250K,
  SO_CITIES_POP_50K,
]

export const ALL_CONTINENT_FILTERS = [
  FILTER_NONE,
  FILTER_AFRICA,
  FILTER_ASIA,
  FILTER_EUROPE,
  FILTER_NORTH_AMERICA,
  FILTER_OCEANIA,
  FILTER_SOUTH_AMERICA,
]

export const ALL_CONTINENT_REGION_FILTERS = [
  FILTER_NORTHERN_AFRICA,
  FILTER_EASTERN_AFRICA,
  FILTER_SOUTHERN_AFRICA,
  FILTER_WESTERN_AFRICA,
  FILTER_CENTRAL_AFRICA,

  FILTER_NORTHERN_ASIA,
  FILTER_CENTRAL_ASIA,
  FILTER_EASTERN_ASIA,
  FILTER_SOUTHERN_ASIA,
  FILTER_SOUTHEASTERN_ASIA,
  FILTER_WESTERN_ASIA,

  FILTER_NORTHERN_EUROPE,
  FILTER_WESTERN_EUROPE,
  FILTER_CENTRAL_EUROPE,
  FILTER_SOUTHERN_EUROPE,
  FILTER_SOUTHEASTERN_EUROPE,
  FILTER_EASTERN_EUROPE,

  FILTER_NORTHERN_NORTH_AMERICA,
  FILTER_CENTRAL_NORTH_AMERICA,
  FILTER_CARIBBEAN_NORTH_AMERICA,

  FILTER_AUSTRALASIA_OCEANIA,
  FILTER_MELANESIA_OCEANIA,
  FILTER_MICRONESIA_OCEANIA,
  FILTER_POLYNESIA_OCEANIA,

  FILTER_NORTHERN_SOUTH_AMERICA,
  FILTER_GUIANAS_SOUTH_AMERICA,
  FILTER_WESTERN_SOUTH_AMERICA,
  FILTER_EASTERN_SOUTH_AMERICA,
  FILTER_SOUTHERN_SOUTH_AMERICA,
]

export const ALL_CONTINENT_AND_CONTINENT_REGION_FILTERS = [
  ...ALL_CONTINENT_FILTERS,
  ...ALL_CONTINENT_REGION_FILTERS,
]

export const ALL_COUNTRY_FILTERS = [
  FILTER_AUSTRALIA,
  FILTER_BRAZIL,
  FILTER_CANADA,
  FILTER_CHINA,
  FILTER_INDIA,
  FILTER_INDONESIA,
  FILTER_RUSSIA,
  FILTER_SOUTH_AFRICA,
  FILTER_USA,
]

export const ALL_COUNTRY_REGION_FILTERS = [
  FILTER_CENTRAL_RUSSIA,
  FILTER_NORTHWESTERN_RUSSIA,
  FILTER_SOUTHERN_RUSSIA,
  FILTER_NORTH_CAUCASIAN_RUSSIA,
  FILTER_VOLGA_RUSSIA,
  FILTER_URAL_RUSSIA,
  FILTER_SIBERIAN_RUSSIA,
  FILTER_FAR_EASTERN_RUSSIA,

  FILTER_NORTHERN_CHINA,
  FILTER_NORTHEASTERN_CHINA,
  FILTER_NORTHWESTERN_CHINA,
  FILTER_EASTERN_CHINA,
  FILTER_CENTRAL_CHINA,
  FILTER_SOUTHERN_CHINA,
  FILTER_SOUTHWESTERN_CHINA,

  FILTER_NORTHEASTERN_USA,
  FILTER_SOUTHERN_USA,
  FILTER_MIDWESTERN_USA,
  FILTER_WESTERN_USA,

  FILTER_JAVA_INDONESIA,
  FILTER_SUMATRA_INDONESIA,
  FILTER_KALIMANTAN_INDONESIA,
  FILTER_SULAWESI_INDONESIA,
  FILTER_NUSA_TENGGARA_INDONESIA,
  FILTER_MALUKU_ISLANDS_INDONESIA,
  FILTER_PAPUA_INDONESIA,

  FILTER_NORTHERN_BRAZIL,
  FILTER_NORTHEASTERN_BRAZIL,
  FILTER_CENTRAL_WESTERN_BRAZIL,
  FILTER_SOUTHEASTERN_BRAZIL,
  FILTER_SOUTHERN_BRAZIL,

  FILTER_NORTHERN_INDIA,
  FILTER_WESTERN_INDIA,
  FILTER_SOUTHERN_INDIA,
  FILTER_EASTERN_INDIA,
  FILTER_NORTHEASTERN_INDIA,
  FILTER_CENTRAL_INDIA,
]

export const ALL_CONTINENT_AND_COUNTRY_AND_COUNTRY_REGION_FILTERS = [
  ...ALL_CONTINENT_FILTERS,
  ...ALL_COUNTRY_FILTERS,
  ...ALL_COUNTRY_REGION_FILTERS,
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
