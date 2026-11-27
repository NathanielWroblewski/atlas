import Config from '../controllers/config.js'
import Prompt from '../controllers/prompt.js'
//import Solution from '../controllers/solution.js'
//import Summary from '../controllers/summary.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const CONTROLLERS = {
  configure_quiz: Config,
  prompt_user: Prompt,
//  see_solution: Solution,
//  summary: Summary,
}

class Router {
  constructor ({ element, gameState }) {
    this.element = element
    this.gameState = gameState

    this.gameState.on('change', () => this.update())
    this.controller = null
  }

  update () {
    const { element, gameState } = this

    if (this.controller) {
      this.controller.removeListeners({ element, gameState })
    }

    this.controller = new CONTROLLERS[gameState.state]({ gameState })
    this.controller.render({ element, gameState })
    this.controller.setListeners({ element, gameState })
    this.controller.run({ element, gameState })
  }
}

export default Router
