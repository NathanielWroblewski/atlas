import { ST_PINPOINT } from "../constants/config.js"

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

const getOffset = digit => 19 - parseInt(digit, 10)

const setPlace = (wheel, offset) => {
  wheel.style.transform = `translateY(${-offset}em)`
}

const tabulateScore = ({ element, score, lastScore, animate }) => {
  const places = element.querySelectorAll('.digit')

  places.forEach((place, index) => {
    const wheel = place.firstElementChild
    wheel.style.transition = 'none'
    setPlace(wheel, getOffset(lastScore[index]))

    void wheel.offsetHeight

    if (animate) {
      const steps = (parseInt(score[index], 10) - parseInt(lastScore[index], 10) + 10) % 10

      wheel.style.transition = ''
      wheel.style.transitionDelay = `${(score.length - 1 - index) * 80}ms`
      setPlace(wheel, getOffset(lastScore[index]) - steps)
    }
  })
}

const render = ({ element, solutionType, prompt, guess, lastScore, score, animate, buttonText = 'Submit' }) => {
  const header = solutionType === ST_PINPOINT
    ? prompt.toUpperCase()
    : (guess || '').toUpperCase()
  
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
          <h2 class="sans-serif center truncate ${header.length > 27 ? 'reduce' : ''}">
            ${header}
          </h2>
        </div>
        <div class="right">
          <p class="serif light small score">
            Score ${renderScore(score)}
          </p>
          <form class="right next">
            <input type="submit" value="${buttonText}" class="serif submit" />
          </form>
        </div>
      </div>
    </div>
  `

  tabulateScore({ element, score, lastScore, animate })
}

export default render
