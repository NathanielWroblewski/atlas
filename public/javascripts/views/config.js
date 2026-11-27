import {
  ST_PINPOINT,
  ST_NAME,
  SO_COUNTRIES,
  SO_STATES,
  SO_COUNTRY_CAPITALS,
  SO_STATE_CAPITALS,
  FILTER_NONE,
  FILTER_AFRICA,
  FILTER_ASIA,
  FILTER_EUROPE,
  FILTER_NORTH_AMERICA,
  FILTER_OCEANIA,
  FILTER_SOUTH_AMERICA,
  SHOW_BORDERS,
  HIDE_BORDERS,
} from '../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
// I am making my contributions/submissions to this project solely in my personal
// capacity and am not conveying any rights to any intellectual property of any
// third parties.

const SOLUTION_TYPES = [
  { name: 'Pinpoint', value: ST_PINPOINT },
  { name: 'Name', value: ST_NAME },
]

const SOLUTION_OBJECTS = [
  { name: 'countries', value: SO_COUNTRIES },
  { name: 'states', value: SO_STATES },
  { name: 'country capitals', value: SO_COUNTRY_CAPITALS },
  { name: 'state capitals', value: SO_STATE_CAPITALS },
]

const FILTERS = [
  { name: 'any region', value: FILTER_NONE },
  { name: 'Africa', value: FILTER_AFRICA },
  { name: 'Asia', value: FILTER_ASIA },
  { name: 'Europe', value: FILTER_EUROPE },
  { name: 'N. America', value: FILTER_NORTH_AMERICA },
  { name: 'Oceania', value: FILTER_OCEANIA },
  { name: 'S. America', value: FILTER_SOUTH_AMERICA },
]

const BORDER_VISIBILITY = [
  { name: 'no', value: HIDE_BORDERS },
  { name: 'visible', value: SHOW_BORDERS },
]

const renderOption = ({ value, name }) => `<option value="${value}">${name}</option>`

const SOLUTION_TYPES_HTML = SOLUTION_TYPES.reduce((html, option) => html += renderOption(option), '')
const SOLUTION_OBJECTS_HTML = SOLUTION_OBJECTS.reduce((html, option) => html += renderOption(option), '')
const FILTERS_HTML = FILTERS.reduce((html, option) => html += renderOption(option), '')
const BORDER_VISIBILITY_HTML = BORDER_VISIBILITY.reduce((html, option) => html += renderOption(option), '')

const render = ({ element }) => {
  element.innerHTML = `
    <div class="column">
      <form class="quiz-config">
        <select name="solution-type" class="serif">
          ${SOLUTION_TYPES_HTML}
        </select>
        <select name="solution-object" class="serif">
          ${SOLUTION_OBJECTS_HTML}
        </select>
        <span class="serif">
          within
        </span>
        <select name="filter" class="serif">
          ${FILTERS_HTML}
        </select>
        <span class="serif">
          given
        </span>
        <select name="show-borders" class="serif">
          ${BORDER_VISIBILITY_HTML}
        </select>
        <span class="serif">
          borders
        </span>
        <input type="submit" value="Begin Quiz" class="serif submit" />
      </form>
    </div>        
  `;
};

export default render;
