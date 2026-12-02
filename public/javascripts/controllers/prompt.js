import Base from './base.js'
import Dealer from '../models/dealer.js'
import renderPrompt from '../views/prompt.js'
import { ST_PINPOINT, ST_NAME } from '../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

class Prompt extends Base {
  constructor ({ element, gameState }) {
    super({ gameState })
    
    this.element = element
    this.gameState = gameState
    
    this.dealer = new Dealer({ config: gameState.getConfiguration() })
    this.dealer.hit()

    this.status = 'prompt'
    this.guess = null;
  }
  
  render ({ element, gameState }) {
    const { solution_type } = gameState.getConfiguration()

    renderPrompt({ element, solutionType: solution_type, prompt: this.dealer.last() })
  }

  setListeners ({ gameState, globe }) {
    const { solution_type } = gameState.getConfiguration()
    
    if (solution_type === ST_PINPOINT) {
      globe.setPinOnClick(location => this.setGuess(location))
    }

    if (gameState.solutionType === ST_NAME) {
      // TODO: Listen to user input
    }

    this._handleSubmit = event => {
      event.preventDefault()
      this.handleSubmit(globe, gameState)
    }

    document.addEventListener('submit', this._handleSubmit)
  }

  setGuess (newGuess) {
    this.guess = newGuess
  }

  handleSubmit (globe, gameState) {    
    this.status === 'prompt'
      ? this.handleGuessSubmission(globe, gameState)
      : this.handleNextPrompt(globe, gameState)
  }

  handleGuessSubmission (globe, gameState) {
    this.guess
      ? this.showSolution(globe, gameState)
      : undefined // Display error to drop a pin first
  }

  handleNextPrompt (globe, gameState) {
    if (this.dealer.isStockExhausted()) {
      // TODO: to summary
    } else {
      globe.clearHighlightedLocation()
      globe.hidePin()
      
      this.status = 'prompt'
      this.guess = null
      this.dealer.hit()
      this.render({ element: this.element, gameState })
    }
  }

  async showSolution (globe, gameState) {    
    const answer = this.dealer.last()
    const { solution_object } = gameState.getConfiguration()
    const geojson = globe.findLocation(solution_object, answer)

    this.status = 'solution'

    // TODO: Support capitals
    const points = await globe.highlightLocation(solution_object, geojson)
    globe.flyToLocation(points)
    // TODO: Show right/wrong and score?

  }

  removeListeners () {
    // TODO: Remove listeners on user input
    // document.removeEventListener('submit', this.handleSubmit)
  }
}

export default Prompt
