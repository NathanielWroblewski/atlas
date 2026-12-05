import Base from './base.js'
import Dealer from '../models/dealer.js'
import renderPrompt from '../views/prompt.js'
import animateScore from '../views/animated_score.js'
import { padScore } from '../utils/score.js'
import {
  HIDDEN_NAME_INPUT_SELECTOR,
  DISPLAYED_GUESS_SELECTOR,
  BANNER_FORM_SELECTOR,
  BANNER_HEADER_SELECTOR,
  GUESS_SUBMIT_NAME,
  NEW_QUIZ_NAME,
} from '../constants/selectors.js'
import { MAX_QUESTION_POINTS } from '../constants/score.js'
import { CURSOR_MOVES, ENTER } from '../constants/keys.js'
import { INVALID_GUESS_ANIMATION, REDUCE_TEXT_SIZE } from '../constants/animations.js'
import { GUESS_RESIZE_THRESHOLD, MAX_GUESS_LENGTH } from '../constants/input.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

class Prompt extends Base {
  constructor ({ element, gameState, globe }) {
    super({ element, gameState, globe })
    
    this.element = element
    this.gameState = gameState
    this.globe = globe
    
    this.dealer = new Dealer({
      config: gameState.getConfiguration(),
      dealt: gameState.getPromptHistory(),
      limit: gameState.getLimit(),
      order: gameState.getOrder(),
    })
  }

  prepare () {
    this.setEventHandlers()
    this.populatePrompt()
    this.setPossiblePoints()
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
      promptNumber: this.dealer.promptNumber(),
      totalPrompts: this.dealer.totalPrompts(),
    })
  }

  setListeners ({ globe }) {    
    const form = this.getForm()
    const submitButton = this.getSubmitButton()
    
    if (this.gameState.isPinpointing()) {
      globe.setPinOnClick(location => this.gameState.setGuess(location))
    }

    if (this.gameState.isNaming()) {
      const hiddenInput = this.getHiddenInput()
      const header = this.getBannerHeader()

      hiddenInput.addEventListener('input', this.handleName)
      hiddenInput.addEventListener('keydown', this.ignoreCursor)
      hiddenInput.addEventListener('blur', this.handleRefocus)
      hiddenInput.addEventListener('mousedown', this.handleRefocus)

      header.addEventListener('click', this.handleRefocus)
    }

    document.addEventListener('keydown', this.handleEnter)
    form.addEventListener('submit', this.handleSubmit)
    submitButton.addEventListener('animationend', this.removeAnimation)
  }

  removeListeners ({ globe }) {
    const form = this.getForm()
    const submitButton = this.getSubmitButton()

    if (this.gameState.isPinpointing()) {
      globe.removePinOnClick()
    }

    if (this.gameState.isNaming()) {
      const hiddenInput = this.getHiddenInput()
      const header = this.getBannerHeader()
    
      hiddenInput.removeEventListener('input', this.handleName)
      hiddenInput.removeEventListener('keydown', this.handleName)
      hiddenInput.removeEventListener('blur', this.handleRefocus)
      hiddenInput.removeEventListener('mousedown', this.handleRefocus)

      header.removeEventListener('click', this.handleRefocus)
    }

    document.removeEventListener('keydown', this.handleEnter)
    form.removeEventListener('submit', this.handleSubmit)
    submitButton.removeEventListener('animationend', this.removeAnimation)
  }

  setEventHandlers () {
    // Text input for naming the location
    if (this.gameState.isNaming()) {
      this.handleName = () => this.recordNameChange()
      this.ignoreCursor = event => CURSOR_MOVES.includes(event.key) && event.preventDefault()
      this.handleRefocus = () => setTimeout(() => this.refocus(), 0)
    }

    // Form submission via enter key
    this.handleEnter = event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      
      if (event.key === ENTER) {
        event.preventDefault()

        this.submitGuess()
      }
    }

    // Form submission or new quiz via clicking the form buttons
    this.handleSubmit = event => {
      event.preventDefault()
      event.stopPropagation()

      event.submitter.name === NEW_QUIZ_NAME
        ? this.newQuiz()
        : this.submitGuess()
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

    globe.toggleBorders(solutionObject, this.gameState.showBorders())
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
      const element = this.getDisplayedGuess()
      const guess = text || ''

      if (guess.length > GUESS_RESIZE_THRESHOLD && !element.classList.contains(REDUCE_TEXT_SIZE)) {
        element.classList.add(REDUCE_TEXT_SIZE)
      }

      if (guess.length <= GUESS_RESIZE_THRESHOLD && element.classList.contains(REDUCE_TEXT_SIZE)) {
        element.classList.remove(REDUCE_TEXT_SIZE)
      } 

      const truncated = guess.length < MAX_GUESS_LENGTH
        ? guess
        : `${guess.slice(0, MAX_GUESS_LENGTH)}…`

      element.textContent = truncated
    }
  }

  getSubmitButton () {
    return this.getForm().querySelector(`input[name="${GUESS_SUBMIT_NAME}"]`)
  }

  getForm () {
    return this.element.querySelector(BANNER_FORM_SELECTOR)
  }

  getBannerHeader () {
    if (this.gameState.isNaming()) {
      return this.element.querySelector(BANNER_HEADER_SELECTOR)
    }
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

  newQuiz () {
    this.clearGlobe()
    this.gameState.configureQuiz()
  }

  clearGlobe () {
    this.globe.clearHighlightedLocation()
    this.globe.hidePin()
  }

  setPossiblePoints () {
    this.gameState.setTotalPoints(this.dealer.totalPrompts() * MAX_QUESTION_POINTS)
  }
}

export default Prompt
