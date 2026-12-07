import {
  ST_PINPOINT,
  ST_NAME,
  SO_COUNTRIES,
  SO_STATES,
  SO_COUNTRY_CAPITALS,
  SO_STATE_CAPITALS,
  SO_OCEANS,
  SO_SEAS,
  SO_AIRPORTS,
  FILTER_NONE,
  FILTER_AFRICA,
  FILTER_ASIA,
  FILTER_EUROPE,
  FILTER_NORTH_AMERICA,
  FILTER_OCEANIA,
  FILTER_SOUTH_AMERICA,
  SHOW_BORDERS,
  HIDE_BORDERS,
  RANDOM_ORDER,
  ALPHABETICAL_ORDER,
  STATIC_DAILY_ORDER,
} from '../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const SOLUTION_TYPES = [
  { name: 'Pinpoint', value: ST_PINPOINT },
  { name: 'Name', value: ST_NAME },
]

const REGION_SOLUTION_OBJECTS = [
  { name: 'countries', value: SO_COUNTRIES },
  { name: 'states', value: SO_STATES },
  { name: 'oceans', value: SO_OCEANS },
  { name: 'seas', value: SO_SEAS },
  { name: 'airports', value: SO_AIRPORTS },
]

const POINT_SOLUTION_OBJECTS = [
  { name: 'country capitals', value: SO_COUNTRY_CAPITALS },
  { name: 'state capitals', value: SO_STATE_CAPITALS },
  { name: 'airports', value: SO_AIRPORTS },
]

const FILTERS = [
  { name: 'any continent', value: FILTER_NONE },
  { name: 'Africa', value: FILTER_AFRICA },
  { name: 'Asia', value: FILTER_ASIA },
  { name: 'Europe', value: FILTER_EUROPE },
  { name: 'N. America', value: FILTER_NORTH_AMERICA },
  { name: 'Oceania', value: FILTER_OCEANIA },
  { name: 'S. America', value: FILTER_SOUTH_AMERICA },
]

const BORDER_VISIBILITY = [
  { name: 'hidden', value: HIDE_BORDERS },
  { name: 'visible', value: SHOW_BORDERS },
]

const PROMPT_COUNTS = [
  { name: 'up to 5', value: 5 },
  { name: 'up to 10', value: 10 },
  { name: 'up to 25', value: 25 },
  { name: 'all', value: Infinity },
]

const SEQUENCING = [
  { name: 'random', value: RANDOM_ORDER },
  { name: 'daily', value: STATIC_DAILY_ORDER },
  { name: 'alphabetical', value: ALPHABETICAL_ORDER },
]

const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const SOLUTION_TYPES_HTML = SOLUTION_TYPES.reduce((html, option) => html += renderOption(option), '')
const REGION_SOLUTION_OBJECTS_HTML = REGION_SOLUTION_OBJECTS.reduce((html, option) => html += renderOption(option), '')
const POINT_SOLUTION_OBJECTS_HTML = POINT_SOLUTION_OBJECTS.reduce((html, option) => html += renderOption(option), '')
const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')
const BORDER_VISIBILITY_HTML = BORDER_VISIBILITY.reduce((html, option) => html += renderOption(option), '')
const PROMPT_COUNT_HTML = PROMPT_COUNTS.reduce((html, option) => html += renderOption(option), '')
const SEQUENCING_HTML = SEQUENCING.reduce((html, option) => html += renderOption(option), '')

const render = ({ element }) => {
  element.innerHTML = `
    <div class="column">
      <form class="quiz-config">
        <div class="flexwrap">
          <select name="solution-type" class="serif">
            ${SOLUTION_TYPES_HTML}
          </select>
          <select name="limit" class="serif">
            ${PROMPT_COUNT_HTML}
          </select>
          <select name="solution-object" class="serif">
            <optgroup label="Regions">
              ${REGION_SOLUTION_OBJECTS_HTML}
            </optgroup>
            <optgroup label="Points">
              ${POINT_SOLUTION_OBJECTS_HTML}
            </optgroup>
          </select>
          <span class="serif">
            from
          </span>
          <select name="filter" class="serif">
            ${FILTERS_HTML}
          </select>
          <div class="linebreak"></div>
          <span class="serif">
            in
          </span>
          <select name="order" class="serif">
            ${SEQUENCING_HTML}
          </select>
          <span class="serif">
            order with borders
          </span>
          <select name="show-borders" class="serif">
            ${BORDER_VISIBILITY_HTML}
          </select>
          <input type="submit" value="Begin Quiz" class="serif submit" />
        </div>
      </form>
    </div>        
  `;
};

export default render;
