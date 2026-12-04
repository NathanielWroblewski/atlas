import Base from './base.js'
import Dealer from '../models/dealer.js'
import renderScore from '../views/solution.js'
import animateScore from '../views/animated_score.js'
import { scoreDistance, padScore } from '../utils/score.js'
import { getDistance } from '../utils/distance.js'
import { MAX_QUESTION_POINTS } from '../constants/score.js'
import { isCloseEnough } from '../utils/text_comparison.js'
import { SOLUTION_ALIASES } from '../constants/aliases.js'
import { BANNER_FORM_SELECTOR, NEW_QUIZ_NAME } from '../constants/selectors.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

class Solution extends Base {
  constructor ({ element, gameState, globe }) {
    super({ element, gameState })
    
    this.element = element
    this.gameState = gameState
    this.globe = globe
    this.dealer = new Dealer({
      config: gameState.getConfiguration(),
      dealt: gameState.getPromptHistory(),
      limit: gameState.getLimit(),
      order: gameState.getOrder(),
    })
  }

  prepare () {
    this.setEventHandlers()
    this.scoreGuess()
  }
  
  render ({ element }) {
    const solutionObject = this.gameState.getSolutionObject()
    const filter = this.gameState.getFilter()
    const score = padScore({ score: this.gameState.lastScore(), solutionObject, filter })
    const wasCorrect = this.gameState.isNaming() && this.isCloseEnough()

    renderScore({
      element,
      solutionType: this.gameState.getSolutionType(),
      prompt: this.gameState.lastPrompt(),
      score,
      wasCorrect,
      promptNumber: this.dealer.promptNumber(),
      totalPrompts: this.dealer.totalPrompts(),
    })
  }

  setListeners () {
    this.getForm().addEventListener('submit', this.handleSubmit)
    document.addEventListener('keydown', this.handleEnter)
  }
  
  removeListeners () {
    this.getForm().removeEventListener('submit', this.handleSubmit)
    document.removeEventListener('keydown', this.handleEnter)
  }

  setEventHandlers () {
    // Form submission or new quiz via clicking the form buttons
    this.handleSubmit = event => {
      event.preventDefault()
      event.stopPropagation()

      event.submitter.name === NEW_QUIZ_NAME
        ? this.newQuiz()
        : this.handleNextPrompt()
    }

    // Form submission on enter
    this.handleEnter = event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      
      if (event.key === 'Enter') {
        event.preventDefault()

        this.handleNextPrompt()
      }
    }
  }

  async run ({ globe }) {
    const solutionObject = this.gameState.getSolutionObject()

    // highlight and fly to solution
    if (this.gameState.isPinpointing()) {
      const prompt = this.gameState.lastPrompt()
      const points = await globe.highlightLocation(solutionObject, this.getPromptGeoJSON())

      globe.flyToLocation(points)
    }
    
    // animate the scoreboard
    const filter = this.gameState.getFilter()
    const score = padScore({ score: this.gameState.lastScore(), solutionObject, filter })
    const lastScore = padScore({ score: this.gameState.prevScore(), solutionObject, filter })

    animateScore({ element: this.element, score, lastScore })
  }

  scoreGuess () {
    if (this.gameState.isPinpointing()) {
      const { km } = getDistance(this.gameState.getGuess(), this.getPromptGeoJSON())
      const score = scoreDistance(km, this.gameState.getSolutionObject())

      this.recordScore(score)
    }

    if (this.gameState.isNaming()) {
      this.recordScore(this.isCloseEnough() ? MAX_QUESTION_POINTS : 0)
    }    
  }

  isCloseEnough () {
    if (!this.gameState.isNaming()) return false

    const prompt = this.gameState.lastPrompt().split(',')[0].toLowerCase()
    const aliases = [prompt].concat(SOLUTION_ALIASES[prompt] || [])

    return isCloseEnough(this.gameState.getGuess(), aliases)
  }

  recordScore (score) {
    this.gameState.recordScore(score)
  }

  handleNextPrompt () {
    this.clearGlobe()

    !this.dealer.isStockExhausted()
      ? this.gameState.promptUser()
      : this.gameState.summary()
  }

  getPromptGeoJSON () {
    return this.globe.findLocation(
      this.gameState.getSolutionObject(),
      this.gameState.lastPrompt(),
    )
  }

  getForm () {
    return this.element.querySelector(BANNER_FORM_SELECTOR)
  }

  newQuiz () {
    this.clearGlobe()
    this.gameState.configureQuiz()
  }

  clearGlobe () {
    this.globe.clearHighlightedLocation()
    this.globe.hidePin()
  }
}

export default Solution
