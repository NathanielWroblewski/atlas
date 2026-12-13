import { getSolutionObjectFilterTemplate, getSubfilterTemplate } from '../utils/filter_template.js'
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
  SO_CITIES_POP_1M,
  SO_CITIES_POP_250K,
  SO_CITIES_POP_50K,
  SHOW_BORDERS,
  HIDE_BORDERS,
  RANDOM_ORDER,
  ALPHABETICAL_ORDER,
  STATIC_DAILY_ORDER,
  FILTER_NONE,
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
]

const POINT_SOLUTION_OBJECTS = [
  { name: 'country capitals', value: SO_COUNTRY_CAPITALS },
  { name: 'state capitals', value: SO_STATE_CAPITALS },
  { name: 'airports', value: SO_AIRPORTS },
  { name: 'cities (pop. +1M)', value: SO_CITIES_POP_1M },
  { name: 'cities (pop. +250K)', value: SO_CITIES_POP_250K },
  { name: 'cities (pop. +50K)', value: SO_CITIES_POP_50K },
]

const BORDER_VISIBILITY = [
  { name: 'hidden', value: HIDE_BORDERS },
  { name: 'visible', value: SHOW_BORDERS },
]

const PROMPT_COUNTS = [
  { name: 'five', value: 5 },
  { name: 'ten', value: 10 },
  { name: '25', value: 25 },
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
const BORDER_VISIBILITY_HTML = BORDER_VISIBILITY.reduce((html, option) => html += renderOption(option), '')
const PROMPT_COUNT_HTML = PROMPT_COUNTS.reduce((html, option) => html += renderOption(option), '')
const SEQUENCING_HTML = SEQUENCING.reduce((html, option) => html += renderOption(option), '')

const render = ({ element, solutionObject = SO_COUNTRIES, filter = FILTER_NONE }) => {
  const filtersHtml = getSolutionObjectFilterTemplate(solutionObject)
  const subfiltersHtml = getSubfilterTemplate(solutionObject, filter)
  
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
          <select name="solution-object" class="serif config-solution-object">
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
          <select name="filter" class="serif config-filter">
            ${filtersHtml}
          </select>
          <span class="subfilter-container">
            ${subfiltersHtml}
          </span>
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
