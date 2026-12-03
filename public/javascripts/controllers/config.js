import Base from './base.js'
import renderConfig from '../views/config.js'
import { CONFIG_FORM_SELECTOR } from '../constants/selectors.js'
import { ENTER } from '../constants/keys.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

class Config extends Base {
  constructor ({ element, gameState }) {
    super({ element, gameState })

    this.element = element
    this.gameState = gameState
  }
  
  render ({ element }) {
    renderConfig({ element })
  }

  prepare () {
    this.setEventHandlers()
  }

  setListeners () {
    this.element.addEventListener('submit', this.handleSubmit)
    this.element.addEventListener('keydown', this.handleKeys)
  }

  removeListeners () {
    this.element.removeEventListener('submit', this.handleSubmit)
    this.element.removeEventListener('keydown', this.handleEnter)
  }

  setEventHandlers () {
    // Form submission via clicking the button
    this.handleSubmit = event => {
      event.preventDefault()

      this.beginQuiz()
    }
    
    // Form submission via enter key
    this.handleEnter = event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      
      if (event.key === ENTER) {
        event.preventDefault()

        this.beginQuiz()
      }
    }
  }

  getValues () {
    try {
      const data = new FormData(this.getForm())
      const json = Object.fromEntries(data.entries())

      return {
        solution_type: json['solution-type'], 
        solution_object: json['solution-object'],
        filter: json['filter'],
        show_borders: json['show-borders']
      }
    } catch (e) {
      return {}
    }
  }

  getForm () {
    return this.element.querySelector(CONFIG_FORM_SELECTOR)
  }

  beginQuiz () {  
    this.gameState.setConfiguration(this.getValues())
    this.gameState.promptUser()
  }
}

export default Config
