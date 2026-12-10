import Base from './base.js'
import renderConfig from '../views/config.js'
import { getSolutionObjectFilterTemplate } from '../utils/filter_template.js'
import { ENTER } from '../constants/keys.js'
import {
  SO_STATES,
  SO_STATE_CAPITALS,
  SO_COUNTRIES,
  SO_COUNTRY_CAPITALS,
  FILTER_AUSTRALIA,
  FILTER_NORTHERN_AFRICA,
} from '../constants/config.js'
import {
  CONFIG_FORM_SELECTOR,
  SOLUTION_OBJECT_CONFIG_SELECTOR,
  FILTER_CONFIG_SELECTOR,
} from '../constants/selectors.js'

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
    this.getSolutionObjectSelectBox().addEventListener('change', this.updateDependents)
    this.element.addEventListener('submit', this.handleSubmit)
    document.addEventListener('keydown', this.handleKeys)
  }

  removeListeners () {
    this.getSolutionObjectSelectBox().removeEventListener('change', this.updateDependents)
    this.element.removeEventListener('submit', this.handleSubmit)
    document.removeEventListener('keydown', this.handleEnter)
  }

  setEventHandlers () {
    // Update dependent select boxes when solution object changes
    this.updateDependents = event => {
      this.handleSolutionObjectChange(event.target.value)
    }
    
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

  handleSolutionObjectChange (solutionObject) {
    const select = this.getFilterSelectBox()
    const options = Array.from(select.options)
    const template = getSolutionObjectFilterTemplate(solutionObject)
    const hasStateFilter = options.find(option => option.value === FILTER_AUSTRALIA)
    const hasRegionFilter = options.find(option => option.value === FILTER_NORTHERN_AFRICA)

    if ([SO_STATES, SO_STATE_CAPITALS].includes(solutionObject) && !hasStateFilter) {
      return select.innerHTML = template
    }

    if ([SO_COUNTRIES, SO_COUNTRY_CAPITALS].includes(solutionObject) && !hasRegionFilter) {
      return select.innerHTML = template
    }

    if (hasStateFilter || hasRegionFilter) {
      return select.innerHTML = template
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
        show_borders: json['show-borders'],
        limit: this.parseLimit(json['limit']),
        order: json['order'],
      }
    } catch (e) {
      return {}
    }
  }

  parseLimit (limit) {
    switch (limit) {
      case '5': return 5
      case '10': return 10
      case '25': return 25
      case 'Infinity': return Infinity
      default: return null
    }
  }

  getForm () {
    return this.element.querySelector(CONFIG_FORM_SELECTOR)
  }

  getSolutionObjectSelectBox () {
    return this.element.querySelector(SOLUTION_OBJECT_CONFIG_SELECTOR)
  }

  getFilterSelectBox () {
    return this.element.querySelector(FILTER_CONFIG_SELECTOR)
  }

  beginQuiz () {  
    this.gameState.setConfiguration(this.getValues())
    this.gameState.promptUser()
  }
}

export default Config
