import Base from './base.js'
import renderScore from '../views/solution.js'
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

    this.scoreGuess()
  }
  
  async render ({ element, gameState, globe }) {
    const prompt = gameState.lastPrompt()
    const { solution_object, solution_type, filter } = gameState.getConfiguration()
    const geojson = globe.findLocation(solution_object, prompt)
    const lastScore = padScore({
      score: this.gameState.penultimateScore(),
      solutionObject: solution_object,
      filter,
    })
    const score = padScore({
      score: this.gameState.lastScore(),
      solutionObject: solution_object,
      filter,
    })

    // TODO: Support capitals
    const points = await globe.highlightLocation(solution_object, geojson)
    globe.flyToLocation(points)

    // TODO: Render nearest?
    renderScore({
      element,
      solutionType: solution_type,
      prompt,
      lastScore,
      score,
    })
  }

  setListeners ({ gameState, globe }) {
    // Form submission
    this.handleSubmit = event => {
      event.preventDefault()
      this.handleNextPrompt(globe, gameState)
    }

    document.addEventListener('submit', this.handleSubmit)

    // Text input
    this.handleKeys = event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      
      if (event.key === 'Enter') {
        event.preventDefault()
        this.handleNextPrompt()
      }
    }

    document.addEventListener('keydown', this.handleKeys)
  }

  handleNextPrompt (globe, gameState) {
    const { solution_object, filter } = this.gameState.getConfiguration()
    const promptCount = MAP_CONFIG_TO_TOTAL_QUESTIONS[solution_object][filter]

    globe.clearHighlightedLocation()
    globe.hidePin()

    this.gameState.getPromptHistory().length < promptCount
      ? gameState.promptUser()
      : gameState.summary()
  }

  removeListeners () {
    document.removeEventListener('submit', this.handleSubmit)
    document.removeEventListener('keydown', this.handleKeys)
  }

  scoreGuess () {
    const cesium = this.globe.cesium
    const { solution_object } = this.gameState.getConfiguration()
    const geojson = this.globe.findLocation(solution_object, this.gameState.lastPrompt())
    const { longitude, latitude } = cesium.Cartographic.fromCartesian(this.gameState.getGuess())
    const lonlat = [cesium.Math.toDegrees(longitude), cesium.Math.toDegrees(latitude)]
    const { km } = getDistance(lonlat, geojson)

    this.recordScore(km)    
  }

  recordScore (km) {
    const { solution_object } = this.gameState.getConfiguration()
    const score = scoreDistance(km, solution_object)

    this.gameState.recordScore(score)
  }
}

export default Solution
