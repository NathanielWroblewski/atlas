import { ST_PINPOINT, ST_NAME } from '../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const WHEEL = '9<br>8<br>7<br>6<br>5<br>4<br>3<br>2<br>1<br>0<br>9<br>8<br>7<br>6<br>5<br>4<br>3<br>2<br>1<br>0'

const renderScore = paddedScore => {
  return paddedScore.split('').reduce((memo, _digit) => {
    return memo += `<span class="digit"><span class="digit-wheel">${WHEEL}</span></span>`   
  }, '')
}

const renderHeader = (solutionType, prompt, wasCorrect) => {
  if (solutionType === ST_PINPOINT) {
    return prompt
  }

  if (solutionType === ST_NAME) {
    const decoration = wasCorrect ? '✓' : '✖'
    const colorClass = wasCorrect ? 'green' : 'red'

    return (
      `<span class="guess ${colorClass}">${decoration} ${prompt}</span>`
    )
  }
}

const render = ({ element, solutionType, prompt, wasCorrect, score, promptNumber, totalPrompts }) => {
  const header = renderHeader(solutionType, prompt, wasCorrect)

  element.innerHTML = `
    <div class="column">
      <div class="grid prompt">
        <div class="left">
          <p class="serif small light italicize">
            ${solutionType === ST_PINPOINT ? 'Click to pin' : 'Type to name'} / Enter to submit
          </p>
          <p class="serif small light italicize">
            Drag to spin / Scroll to zoom
          </p>
        </div>
        <div>
          <p class="serif small light center">
            ${solutionType === ST_PINPOINT ? 'Pinpoint' : 'Name'}
          </p>
          <h2 class="all-caps sans-serif center truncate ${prompt.length > 27 ? 'reduce' : ''}">
            ${header}
          </h2>
        </div>
        <div class="right">
          <p class="serif light small page-number">
            # ${promptNumber} / ${totalPrompts}
          </p>
          <p class="serif light small score">
            Score ${renderScore(score)}
          </p>
          <form class="right next banner-form">
            <input name="new-quiz" type="submit" value="Reset" class="serif submit secondary" />
            <input name="next-prompt" type="submit" value="Next" class="serif submit" />
          </form>
        </div>
      </div>
    </div>
  `
}

export default render
