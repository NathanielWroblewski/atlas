import Base from './base.js'
import Dealer from '../models/dealer.js'
import renderPrompt from '../views/prompt.js'
import animateScore from '../views/animated_score.js'
import { padScore } from '../utils/score.js'
import {
  HIDDEN_NAME_INPUT_SELECTOR,
  DISPLAYED_GUESS_SELECTOR,
  GUESS_SUBMIT_SELECTOR,
} from '../constants/selectors.js'
import { CURSOR_MOVES, ENTER } from '../constants/keys.js'
import { INVALID_GUESS_ANIMATION } from '../constants/animations.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

class Prompt extends Base {
  constructor ({ element, gameState }) {
    super({ element, gameState })
    
    this.element = element
    this.gameState = gameState
    
    this.dealer = new Dealer({
      config: gameState.getConfiguration(),
      dealt: gameState.getPromptHistory(),
    })
  }

  prepare () {
    this.setEventHandlers()
    this.populatePrompt()
  }
  
  render () {
    const solutionObject = this.gameState.getSolutionObject()
    const score = padScore({
      score: this.gameState.lastScore(),
      solutionObject,
      filter: this.gameState.getFilter(),
    })

    renderPrompt({
      element: this.element,
      solutionType: this.gameState.getSolutionType(),
      prompt: this.gameState.lastPrompt(),
      guess: this.gameState.getGuess(),
      score: score,
    })
  }

  setListeners ({ globe }) {    
    if (this.gameState.isPinpointing()) {
      globe.setPinOnClick(location => this.gameState.setGuess(location))
    }

    if (this.gameState.isNaming()) {
      const hiddenInput = this.getHiddenInput()

      hiddenInput.addEventListener('input', this.handleName)
      hiddenInput.addEventListener('keydown', this.ignoreCursor)
      hiddenInput.addEventListener('blur', this.ignoreBlur)
      hiddenInput.addEventListener('mousedown', this.ignoreUnfocus)
    }

    this.element.addEventListener('keydown', this.handleKeys)
    this.element.addEventListener('submit', this.handleSubmit)

    this.getSubmitButton().addEventListener('animationend', this.removeAnimation)
  }

  removeListeners ({ globe }) {
    if (this.gameState.isPinpointing()) {
      globe.removePinOnClick()
    }

    if (this.gameState.isNaming()) {
      const hiddenInput = this.getHiddenInput()
    
      hiddenInput.removeEventListener('input', this.handleName)
      hiddenInput.removeEventListener('keydown', this.handleName)
      hiddenInput.removeEventListener('blur', this.ignoreBlur)
      hiddenInput.removeEventListener('mousedown', this.ignoreUnfocus)
    }

    this.element.removeEventListener('submit', this.handleSubmit)
    this.element.removeEventListener('keydown', this.handleKeys)

    this.getSubmitButton().removeEventListener('animationend', this.removeAnimation)
  }

  setEventHandlers () {
    // Text input for naming the location
    if (this.gameState.isNaming()) {
      this.handleName = () => this.recordNameChange()
      this.ignoreCursor = event => CURSOR_MOVES.includes(event.key) && event.preventDefault()
      this.ignoreBlur = () => setTimeout(() => this.refocus(), 0)
      this.ignoreUnfocus = () => setTimeout(() => this.refocus(), 0)
    }

    // Form submission via enter key
    this.handleKeys = event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      
      if (event.key === ENTER) {
        event.preventDefault()

        this.submitGuess()
      }
    }

    // Form submission via clicking the submit button
    this.handleSubmit = event => {
      event.preventDefault()

      this.submitGuess()
    }

    // Remove invalid guess animations after animation completes
    this.removeAnimation = () => {
      this.getSubmitButton().classList.remove(INVALID_GUESS_ANIMATION)
    }    
  }

  run ({ globe }) {
    const solutionObject = this.gameState.getSolutionObject()
    const filter = this.gameState.getFilter()
    const score = padScore({ score: this.gameState.lastScore(), solutionObject, filter })

    // By setting lastScore = score, score wheels will be offset but will not spin
    animateScore({ element: this.element, score, lastScore: score })

    if (this.gameState.isNaming()) {
      this.highlightPrompt(globe)
      this.refocus()
    }
  }

  populatePrompt () {
    this.gameState.recordPrompt(this.dealer.hit())
  }

  submitGuess () {
    this.gameState.isValidGuess(this.gameState.getGuess())
      ? this.gameState.seeSolution()
      : this.invalidGuess()
  }

  invalidGuess () {
    const button = this.getSubmitButton()

    button.classList.remove(INVALID_GUESS_ANIMATION)
    button.classList.add(INVALID_GUESS_ANIMATION)
  }

  recordNameChange () {
    if (this.gameState.isNaming()) {
      const guess = this.getHiddenInput().value || null
      
      this.gameState.setGuess(guess)
      this.setDisplayedGuess(guess)    
    }
  }

  getHiddenInput () {
    if (this.gameState.isNaming()) {
      return this.element.querySelector(HIDDEN_NAME_INPUT_SELECTOR)
    }
  }

  getDisplayedGuess () {
    if (this.gameState.isNaming()) {
      return this.element.querySelector(DISPLAYED_GUESS_SELECTOR)
    }
  }

  setDisplayedGuess (text) {
    if (this.gameState.isNaming()) {
      this.getDisplayedGuess().textContent = text || ''
    }
  }

  getSubmitButton () {
    return this.element.querySelector(GUESS_SUBMIT_SELECTOR)
  }

  refocus () {
    if (this.gameState.isNaming()) {
      this.getHiddenInput().focus()
    }
  }

  async highlightPrompt (globe) {
    if (this.gameState.isNaming()) {
      const solutionObject = this.gameState.getSolutionObject()
      const geojson = globe.findLocation(solutionObject, this.gameState.lastPrompt())
      const points = await globe.highlightLocation(solutionObject, geojson)

      globe.flyToLocation(points)
    }
  }
}

export default Prompt
