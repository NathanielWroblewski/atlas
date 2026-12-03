import Base from './base.js'
import renderScore from '../views/solution.js'
import { ST_PINPOINT, ST_NAME } from '../constants/config.js'
import { MAX_SCORE_LENGTH } from '../constants/score.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

class Solution extends Base {
  constructor ({ element, gameState }) {
    super({ element, gameState })
    
    this.element = element
    this.gameState = gameState    
  }
  
  render ({ element, gameState, globe }) {
    const { solution_type } = gameState.getConfiguration()

    renderScore({
      element,
      solutionType: solution_type,
      prompt: gameState.lastPrompt(),
      lastScore: `${1234}`.padStart(MAX_SCORE_LENGTH, '0'), // score must be a string padded to the max score
      score: `${2756}`.padStart(MAX_SCORE_LENGTH, '0'),
    })
    this.renderSolution(globe, this.gameState)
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
    globe.clearHighlightedLocation()
    globe.hidePin()

    // TODO: figure out how to get isStockExhausted without dealer
    // TODO: transition to summary in that case
    gameState.promptUser()
  }

  async renderSolution (globe, gameState) {    
    const prompt = gameState.lastPrompt()
    const { solution_object } = gameState.getConfiguration()
    const geojson = globe.findLocation(solution_object, prompt)

    // TODO: Support capitals
    const points = await globe.highlightLocation(solution_object, geojson)
    globe.flyToLocation(points)
  }

  removeListeners () {
    document.removeEventListener('submit', this.handleSubmit)
    document.removeEventListener('keydown', this.handleKeys)
  }
}

export default Solution
