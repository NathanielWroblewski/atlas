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

  prepare () {
    this.setEventHandlers()
  }
  
  render ({ element }) {
    const solutionObject = this.gameState.getSolutionObject()
    const filter = this.gameState.getFilter()
    const score = padScore({ score: this.gameState.lastScore(), solutionObject, filter })
    
    renderSummary({
      element,
      solutionType: this.gameState.getSolutionType(),
      solutionObject,
      filter,
      showBorders: this.gameState.showBorders(),
      limit: this.gameState.getLimit(),
      order: this.gameState.getOrder(),
      score
    })
  }

  setListeners () {
    document.addEventListener('keydown', this.handleEnter)
    this.element.addEventListener('submit', this.handleSubmit)
  }

  removeListeners () {
    document.removeEventListener('keydown', this.handleEnter)
    this.element.removeEventListener('submit', this.handleSubmit)
  }

  setEventHandlers () {
    // form submission via enter key
    this.handleEnter = event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      
      if (event.key === 'Enter') {
        event.preventDefault()

        this.newQuiz()
      }
    }

    // Form submissions via button click
    this.handleSubmit = event => {
      event.preventDefault()

      this.newQuiz()
    }
  }

  newQuiz () {
    this.gameState.configureQuiz()
  }
}

export default Summary
