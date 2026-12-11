import { ST_PINPOINT, FILTER_NONE, STATIC_DAILY_ORDER } from "../constants/config.js"

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const separate = internalText => internalText.replace('_', ' ')
const capitalize = text => text.charAt(0).toUpperCase() + text.slice(1)

const swaps = text => {
  switch (text) {
    case 'Usa': return 'USA'
    default: return text
  }
}

const render = ({ element, solutionType, solutionObject, filter, showBorders, score, limit, order }) => {
  const continent = filter.split('_').map(cont => swaps(capitalize(cont))).join(' ')
  const type = solutionType === ST_PINPOINT ? 'Pinpoint' : 'Name'
  const object = separate(solutionObject)
  const region = filter === FILTER_NONE ? 'globally' : `in ${continent}`
  const borderVisibility = showBorders ? 'with' : 'without'
  const count = limit === Infinity ? 'all' : limit
  const sequencing = order === STATIC_DAILY_ORDER ? 'daily' : order

  element.innerHTML = `
    <div class="column">
      <div class="grid prompt">
        <div class="left">
          <p class="serif small light italicize">
            ${type} ${count} ${sequencing} ${object}
          </p>
          <p class="serif small light italicize">
            ${region} ${borderVisibility} borders
          </p>
        </div>
        <div>
          <p class="serif small light center">
            Score
          </p>
          <h2 class="sans-serif center">
            ${score}
          </h2>
        </div>
        <form class="right next">
          <a class="share light serif small" href="#">Copy Results</a>
          <input type="submit" value="New Quiz" class="serif submit" />
        </form>
      </div>
    </div>
  `
}

export default render
