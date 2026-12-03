import Base from './base.js'
import renderScore from '../views/solution.js'
import animateScore from '../views/animated_score.js'
import { scoreDistance, padScore } from '../utils/score.js'
import { getDistance } from '../utils/distance.js'
import { MAP_CONFIG_TO_TOTAL_QUESTIONS } from '../constants/score.js'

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
  }

  prepare () {
    this.setEventHandlers()
    this.scoreGuess()
  }
  
  async render () {
    const solutionObject = this.gameState.getSolutionObject()
    const filter = this.gameState.getFilter()
    const lastScore = padScore({ score: this.gameState.prevScore(), solutionObject, filter })
    const score = padScore({ score: this.gameState.lastScore(), solutionObject, filter })
    const points = await globe.highlightLocation(solutionObject, this.getPromptGeoJSON())

    globe.flyToLocation(points)

    renderScore({ element, solutionType: this.gameState.getSolutionType(), prompt, score })
    // TODO: Render nearest?
  }

  setListeners () {
    document.addEventListener('submit', this.handleSubmit)
    document.addEventListener('keydown', this.handleEnter)
  }
  
  removeListeners () {
    document.removeEventListener('submit', this.handleSubmit)
    document.removeEventListener('keydown', this.handleEnter)
  }

  setEventHandlers () {
    // Form submission on button click
    this.handleSubmit = event => {
      event.preventDefault()
      
      this.handleNextPrompt()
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

  run () {
    animateScore({
      element: this.element,
      score: this.gameState.lastScore(),
      lastScore: this.gameState.prevScore(),
    })
  }

  scoreGuess () {
    const { km } = getDistance(
      this.gameState.getGuess(),
      this.getPromptGeoJSON(),
    )

    this.recordScore(km)    
  }

  recordScore (km) {
    const score = scoreDistance(km, this.gameState.getSolutionObject())

    this.gameState.recordScore(score)
  }

  handleNextPrompt () {
    const { solution_object, filter } = this.gameState.getConfiguration()
    const promptCount = MAP_CONFIG_TO_TOTAL_QUESTIONS[solution_object][filter]

    this.globe.clearHighlightedLocation()
    this.globe.hidePin()

    this.gameState.getPromptHistory().length < promptCount
      ? this.gameState.promptUser()
      : this.gameState.summary()
  }

  getPromptGeoJSON () {
    return this.globe.findLocation(
      this.gameState.getSolutionObject(),
      this.gameState.lastPrompt(),
    )
  }
}

export default Solution
