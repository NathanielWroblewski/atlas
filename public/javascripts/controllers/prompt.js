import Base from './base.js'
import Dealer from '../models/dealer.js'
import renderPrompt from '../views/prompt.js'
import { ST_PINPOINT, ST_NAME } from '../constants/config.js'
import { importWithFallback } from '../utils/import.js'

const Cesium = await importWithFallback(
  'https://cdn.jsdelivr.net/npm/cesium@1.120.0/Build/Cesium/Cesium.js',
  '../vendor/cesium@v1.120.0.min.js'
)

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

class Prompt extends Base {
  constructor ({ gameState }) {
    super({ gameState })
    
    this.dealer = new Dealer({ config: gameState.getConfiguration() })
    this.dealer.hit()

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

    // TODO: on submit    
  }

  setGuess (newGuess) {
    this.guess = newGuess
  }

  removeListeners () {
    // TODO: Remove listeners on user input
    // document.removeEventListener('submit', this.handleSubmit)
  }
}

export default Prompt
