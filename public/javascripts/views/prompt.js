import { ST_PINPOINT, ST_NAME } from '../constants/config.js'
import { GUESS_RESIZE_THRESHOLD, MAX_GUESS_LENGTH } from '../constants/input.js'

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

const renderHiddenInput = solutionType => {
  return solutionType === ST_NAME
    ? `<input class="name-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="${MAX_GUESS_LENGTH}" />`
    : ''
}

const render = ({ element, solutionType, prompt, guess, score, promptNumber, totalPrompts }) => {
  const header = solutionType === ST_PINPOINT
    ? prompt
    : `<span class="guess truncate">${guess || ''}</span><span class="cursor"></span>`
  const isReduced = solutionType === ST_PINPOINT
    ? prompt.length > GUESS_RESIZE_THRESHOLD
    : (guess || '').length > GUESS_RESIZE_THRESHOLD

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
        <div class="banner-header-container">
          <p class="serif small light center">
            ${solutionType === ST_PINPOINT ? 'Pinpoint' : 'Name'}
          </p>
          <h2 class="all-caps sans-serif center truncate ${isReduced ? 'reduce' : ''}">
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
            <input name="submit-guess" type="submit" value="Submit" class="serif submit" />
          </form>
        </div>
      </div>
    ${renderHiddenInput(solutionType)}
    </div>
  `
}

export default render
