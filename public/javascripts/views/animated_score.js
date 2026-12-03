import { DIGIT_SELECTOR } from '../constants/selectors.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const getOffset = digit => 19 - parseInt(digit, 10)
const setPlace = (wheel, offset) => wheel.style.transform = `translateY(${-offset}em)`

const renderAnimatedScore = ({ element, score, lastScore }) => {
  const places = element.querySelectorAll(DIGIT_SELECTOR)
  const isAnimating = score !== lastScore

  places.forEach((place, index) => {
    const wheel = place.firstElementChild

    wheel.style.transition = 'none'
    setPlace(wheel, getOffset(lastScore[index]))
    void wheel.offsetHeight // reflow

    if (isAnimating) { // animate from last score to current score
      const steps = (parseInt(score[index], 10) - parseInt(lastScore[index], 10) + 10) % 10

      wheel.style.transition = ''
      wheel.style.transitionDelay = `${(score.length - 1 - index) * 80}ms`

      setPlace(wheel, getOffset(lastScore[index]) - steps)
    }
  })
}

export default renderAnimatedScore
