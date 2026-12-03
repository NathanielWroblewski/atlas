import Base from './base.js'
import renderSummary from '../views/summary.js'
import { padScore } from '../utils/score.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

class Summary extends Base {
  constructor ({ element, gameState }) {
    super({ element, gameState })
    
    this.element = element
    this.gameState = gameState    
  }
  
  render ({ element, gameState }) {
    const {
      solution_type, solution_object, filter, show_borders,
    } = gameState.getConfiguration()
    const score = padScore({
      score: gameState.lastScore(),
      solutionObject: solution_object,
      filter,
    })
    
    renderSummary({
      element,
      solutionType: solution_type,
      solutionObject: solution_object,
      filter,
      showBorders: show_borders,
      score: score,
    })
  }

  setListeners () {
    // Text input
    this.handleKeys = event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      
      if (event.key === 'Enter') {
        event.preventDefault()
        this.newQuiz()
      }
    }

    document.addEventListener('keydown', this.handleKeys)

    // Form submissions
    this.handleSubmit = event => {
      event.preventDefault()
      this.newQuiz()
    }

    document.addEventListener('submit', this.handleSubmit)
  }

  removeListeners () {
    document.removeEventListener('submit', this.handleSubmit)
    document.removeEventListener('keydown', this.handleKeys)
  }

  newQuiz () {
    this.gameState.configureQuiz()
  }
}

export default Summary
