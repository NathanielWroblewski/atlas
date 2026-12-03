import Base from './base.js'
import Dealer from '../models/dealer.js'
import renderPrompt from '../views/prompt.js'
import { ST_PINPOINT, ST_NAME } from '../constants/config.js'
import { MAX_SCORE_LENGTH } from '../constants/score.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const INVALID_GUESS_CLASS = 'shake'
const SUBMIT_BUTTON = 'input[type="submit"]'

class Prompt extends Base {
  constructor ({ element, gameState }) {
    super({ element, gameState })
    
    this.element = element
    this.gameState = gameState
    
    this.dealer = new Dealer({
      config: gameState.getConfiguration(),
      dealt: gameState.getPromptHistory(),
    })
    this.populatePrompt()
  }

  populatePrompt () {
    this.gameState.recordPrompt(this.dealer.hit())
  }
  
  render ({ element, gameState }) {
    const { solution_type } = gameState.getConfiguration()

    renderPrompt({
      element,
      solutionType: solution_type,
      prompt: this.gameState.lastPrompt(),
      guess: this.gameState.getGuess(),
      lastScore: `${1234}`.padStart(MAX_SCORE_LENGTH, '0'), // score must be a string padded to the max score
      score: `${2756}`.padStart(MAX_SCORE_LENGTH, '0'),
    })
  }

  setListeners ({ gameState, globe }) {
    const { solution_type } = gameState.getConfiguration()
    
    if (solution_type === ST_PINPOINT) {
      globe.setPinOnClick(location => this.gameState.setGuess(location))
    }

    if (gameState.solutionType === ST_NAME) {
      // TODO: Listen to user input
    }

    // Text input
    this.handleKeys = event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      
      if (event.key === 'Enter') {
        event.preventDefault()
        this.submitGuess()
      }
    }

    document.addEventListener('keydown', this.handleKeys)

    // Form submissions
    this.handleSubmit = event => {
      event.preventDefault()
      this.submitGuess()
    }

    document.addEventListener('submit', this.handleSubmit)

    // Invalid guess animations
    const button = this.element.querySelector(SUBMIT_BUTTON)

    button.addEventListener('animationend', () => button.classList.remove(INVALID_GUESS_CLASS))
  }

  removeListeners ({ globe }) {
    document.removeEventListener('submit', this.handleSubmit)
    document.removeEventListener('keydown', this.handleKeys)

    globe.removePinOnClick()
  }

  submitGuess () {
    this.gameState.getGuess()
      ? this.gameState.seeSolution()
      : this.invalidGuess()
  }

  invalidGuess () {
    const button = this.element.querySelector(SUBMIT_BUTTON)

    button.classList.remove(INVALID_GUESS_CLASS)
    button.classList.add(INVALID_GUESS_CLASS)
  }
}

export default Prompt
