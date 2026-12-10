import Base from './base.js'
import renderSummary from '../views/summary.js'
import renderShare from '../templates/share.js'
import { padScore } from '../utils/score.js'
import { SHARE_LINK_SELECTOR } from '../constants/selectors.js'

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
    const score = padScore({
      score: this.gameState.lastScore(),
      possiblePoints: this.gameState.getPossiblePoints(),
    })
    
    renderSummary({
      element,
      solutionType: this.gameState.getSolutionType(),
      solutionObject: this.gameState.getSolutionObject(),
      filter: this.gameState.getFilter(),
      showBorders: this.gameState.showBorders(),
      limit: this.gameState.getLimit(),
      order: this.gameState.getOrder(),
      score
    })
  }

  setListeners () {
    document.addEventListener('keydown', this.handleEnter)
    this.element.addEventListener('submit', this.handleSubmit)
    this.getShareLink().addEventListener('click', this.handleShare)
  }

  removeListeners () {
    document.removeEventListener('keydown', this.handleEnter)
    this.element.removeEventListener('submit', this.handleSubmit)
    this.getShareLink().removeEventListener('click', this.handleShare)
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

    // Copy results to clipboard for sharing
    this.handleShare = event => {
      event.preventDefault()

      this.copy(this.getShareText())
    }
  }

  getShareText () {
    return renderShare({
      solutionType: this.gameState.getSolutionType(),
      solutionObject: this.gameState.getSolutionObject(),
      filter: this.gameState.getFilter(),
      limit: this.gameState.getLimit(),
      order: this.gameState.getOrder(),
      showBorders: this.gameState.showBorders(),
      percentage: this.gameState.getScorePercentage(),
      date: new Date().toLocaleDateString(),
      score: this.gameState.lastScore(),
      possiblePoints: this.gameState.getPossiblePoints(),
    })
  }

  async copy (text) {
    const link = this.getShareLink()

    try {
      await navigator.clipboard.writeText(text)

      link.textContent = 'Copied!'
    } catch (err) {
      console.error('Clipboard write failed:', err)
      link.textContent = 'Copy failed'
    }

    setTimeout(() => link.textContent = 'Share Results', 1000)
  }
  

  getShareLink () {
    return this.element.querySelector(SHARE_LINK_SELECTOR)
  }

  newQuiz () {
    this.gameState.configureQuiz()
  }
}

export default Summary
