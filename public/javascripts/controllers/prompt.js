import Base from './base.js'
import Dealer from '../models/dealer.js'
import renderPrompt from '../views/prompt.js'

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
  }
  
  render ({ element }) {
    renderPrompt({ element, prompt: this.dealer.last() })
  }

  setListeners ({ gameState }) {
    // if naming countries
      // TODO: Listen to user input
      // TODO: Listen to submit
    // else if pinpointing
      // TODO: Listen to pin drag and drop
      // TODO: listen to submit
  }

  removeListeners () {
    // TODO: Remove listeners on user input
    // document.removeEventListener('submit', this.handleSubmit)
  }
}

export default Prompt
