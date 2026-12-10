import FiniteStateMachine from './finite_state_machine.js'
import { isPlainObject } from '../utils/type.js'
import {
  ALL_SOLUTION_TYPES,
  ALL_SOLUTION_OBJECTS,
  ALL_CONTINENT_FILTERS,
  ALL_CONTINENT_AND_CONTINENT_REGION_FILTERS,
  ALL_CONTINENT_AND_COUNTRY_AND_COUNTRY_REGION_FILTERS,
  ALL_BORDER_OPTIONS,
  ALL_SEQUENCING_OPTIONS,
  ALL_QUANTITY_OPTIONS,
  ST_NAME,
  ST_PINPOINT,
  SHOW_BORDERS,
  SO_STATES,
  SO_STATE_CAPITALS,
  SO_COUNTRIES,
  SO_COUNTRY_CAPITALS,
} from '../constants/config.js'
import { MAX_GUESS_LENGTH } from '../constants/input.js'
import { MAX_QUESTION_POINTS } from '../constants/score.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const CONFIGURE_QUIZ = 'configure_quiz'
const PROMPT_USER = 'prompt_user'
const SEE_SOLUTION = 'see_solution'
const SUMMARY = 'summary'

// Application transitions:
// ┌──▶ configure_quiz ──▶ prompt_user ⇄ see_solution ──▶ summary ──┐
// └────────────────────────────┴──────────────┴────────────────────┘
const TRANSITIONS = [
  { from: CONFIGURE_QUIZ, to: PROMPT_USER },
  { from: PROMPT_USER, to: SEE_SOLUTION },
  { from: PROMPT_USER, to: CONFIGURE_QUIZ },
  { from: SEE_SOLUTION, to: PROMPT_USER },
  { from: SEE_SOLUTION, to: SUMMARY },
  { from: SEE_SOLUTION, to: CONFIGURE_QUIZ },
  { from: SUMMARY, to: CONFIGURE_QUIZ },
]

class GameState extends FiniteStateMachine {
  constructor ({ transitions = TRANSITIONS, state = CONFIGURE_QUIZ }) {
    super({ transitions, state })

    this.data = {
      config: {},
      guess: null,
      prompts: [],
      scores: [],
      totalPrompts: null,
    }
  }

  // State transitions

  configureQuiz () {
    this.reset()
    
    this.transition(CONFIGURE_QUIZ) 
  }

  promptUser () {
    if (this.isValidConfiguration(this.data.config)) {
      this.resetGuess()
      this.transition(PROMPT_USER)      
    }
  }

  seeSolution () {
    if (this.isValidGuess(this.getGuess())) {
      this.transition(SEE_SOLUTION)
    }
  }

  summary () {
    this.transition(SUMMARY)
  }

  // Quiz configuration

  setConfiguration (newConfiguration) {    
    if (this.isValidConfiguration(newConfiguration)) {
      this.data.config = newConfiguration
    }
  }

  getConfiguration () {
    const clone = JSON.parse(JSON.stringify(this.data.config))

    clone.limit = this.data.config.limit

    return clone
  }
  
  isValidConfiguration (config) {    
    return (
      isPlainObject(config)
      && ALL_SOLUTION_TYPES.includes(config.solution_type)
      && ALL_SOLUTION_OBJECTS.includes(config.solution_object)
      && this.isValidFilter(config.solution_object, config.filter)
      && ALL_BORDER_OPTIONS.includes(config.show_borders)
      && ALL_QUANTITY_OPTIONS.includes(config.limit)
      && ALL_SEQUENCING_OPTIONS.includes(config.order)
    )
  }

  isValidFilter (solutionObject, filter) {
    switch (solutionObject) {
      case SO_STATES:
      case SO_STATE_CAPITALS:
        return ALL_CONTINENT_AND_COUNTRY_AND_COUNTRY_REGION_FILTERS.includes(filter)
      case SO_COUNTRIES:
      case SO_COUNTRY_CAPITALS:
        return ALL_CONTINENT_AND_CONTINENT_REGION_FILTERS.includes(filter)
      default:
        return ALL_CONTINENT_FILTERS.includes(filter)
    }
  }

  resetConfiguration () {
    this.data.config = {}
  }

  getSolutionType () {
    return this.getConfiguration().solution_type
  }

  isNaming () {
    return this.getSolutionType() === ST_NAME
  }

  isPinpointing () {
    return this.getSolutionType() === ST_PINPOINT
  }

  getSolutionObject () {
    return this.getConfiguration().solution_object
  }

  getFilter () {
    return this.getConfiguration().filter
  }

  showBorders () {
    return this.getConfiguration().show_borders === SHOW_BORDERS
  }

  getOrder () {
    return this.getConfiguration().order
  }

  getLimit () {
    return this.getConfiguration().limit
  }

  // User guesses
  getGuess () {
    return this.data.guess
  }

  setGuess (guess) {
    if (this.isValidGuess(guess)) {
      this.data.guess = guess
    }
  } 

  isValidGuess (guess) {
    if (this.isNaming()) {
      const guessLength = (guess || '').length

      return guessLength <= MAX_GUESS_LENGTH && guessLength > 0
    }

    if (this.isPinpointing()) {
      return !!guess
    }

    return false
  } 

  resetGuess () {
    this.data.guess = null
  }

  // Dealt prompts

  getPromptHistory () {
    return this.data.prompts
  }

  recordPrompt (prompt) {
    this.data.prompts.push(prompt)
  }

  lastPrompt () {
    return this.data.prompts[this.data.prompts.length - 1]
  }

  resetPromptHistory () {
    this.data.prompts = []
  }

  // score
  getScoreHistory () {
    return this.data.scores
  }

  lastScore () {
    return this.getScoreHistory().reduce((memo, score) => memo += score, 0)
  }

  prevScore () {
    return this.lastScore() - (this.data.scores[this.data.scores.length - 1] || 0)
  }
  
  recordScore (newScore) {
    if (this.getScoreHistory().length < this.getPromptHistory().length) {
      this.data.scores.push(newScore)
    }
  }

  resetScoreHistory () {
    this.data.scores = []
  }

  setTotalPrompts (total) {
    if (total > 0 && total < Infinity) {
      this.data.totalPrompts = total
    }
  }

  getTotalPrompts () {
    return this.data.totalPrompts || 0
  }

  getPossiblePoints () {
    return this.getTotalPrompts() * MAX_QUESTION_POINTS
  }

  getScorePercentage () {
    if (this.data.totalPoints > 0) {
      return this.lastScore() / this.getPossiblePoints() * 100
    }
  }

  reset () {    
    this.resetConfiguration()
    this.resetPromptHistory()
    this.resetScoreHistory()
    this.resetGuess()
  }
}

export default GameState
