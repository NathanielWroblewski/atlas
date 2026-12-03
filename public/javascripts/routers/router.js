import Config from '../controllers/config.js'
import Prompt from '../controllers/prompt.js'
import Solution from '../controllers/solution.js'
import Summary from '../controllers/summary.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const CONTROLLERS = {
  configure_quiz: Config,
  prompt_user: Prompt,
  see_solution: Solution,
  summary: Summary,
}

class Router {
  constructor ({ element, gameState, globe }) {
    this.element = element
    this.gameState = gameState
    this.globe = globe

    this.gameState.on('change', () => this.update())
    this.controller = null
  }

  update () {
    const { element, gameState, globe } = this

    if (this.controller) {
      this.controller.removeListeners({ element, gameState, globe })
    }

    this.controller = new CONTROLLERS[gameState.state]({ element, gameState, globe })
    this.controller.prepare({ element, gameState, globe })
    this.controller.render({ element, gameState, globe })
    this.controller.setListeners({ element, gameState, globe })
    this.controller.run({ element, gameState, globe })
  }
}

export default Router
