import Base from './base.js'
import renderConfig from '../views/config.js'
import {
  getSolutionObjectFilterTemplate,
  getSubfilterTemplate,
  shouldRenderSubfilterTemplate,
  shouldRenderFilterTemplate,
} from '../utils/filter_template.js'
import { ENTER } from '../constants/keys.js'
import {
  CONFIG_FORM_SELECTOR,
  SOLUTION_OBJECT_CONFIG_SELECTOR,
  FILTER_CONFIG_SELECTOR,
  SUBFILTER_CONTAINER_SELECTOR,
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
    this.getFilterSelectBox().addEventListener('change', this.updateSubfilter)
    this.element.addEventListener('submit', this.handleSubmit)
    document.addEventListener('keydown', this.handleKeys)
  }

  removeListeners () {
    this.getSolutionObjectSelectBox().removeEventListener('change', this.updateDependents)
    this.getFilterSelectBox().removeEventListener('change', this.updateSubfilter)
    this.element.removeEventListener('submit', this.handleSubmit)
    document.removeEventListener('keydown', this.handleEnter)
  }

  setEventHandlers () {
    // Update dependent select boxes when solution object changes (filter)
    this.updateDependents = event => {
      this.handleSolutionObjectChange(event.target.value)
    }

    // Update dependent select boxes when filter changes (sub-filter)
    this.updateSubfilter = event => {
      this.handleFilterChange(event.target.value)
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
    const element = this.getFilterSelectBox()

    if (shouldRenderFilterTemplate({ solutionObject, element })) {
      element.innerHTML = getSolutionObjectFilterTemplate(solutionObject)
    }

    this.handleFilterChange(this.getFilterSelectBox().value)
  }

  handleFilterChange (filter) {
    const solutionObject = this.getSolutionObjectSelectBox().value
    const element = this.getSubfilterContainer()

    if (shouldRenderSubfilterTemplate({ solutionObject, filter, element })) {
      element.innerHTML = getSubfilterTemplate(solutionObject, filter)
    }        
  }

  getValues () {
    try {
      const data = new FormData(this.getForm())
      const json = Object.fromEntries(data.entries())

      return {
        solution_type: json['solution-type'], 
        solution_object: json['solution-object'],
        filter: json['subfilter'] || json['filter'],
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

  getSubfilterContainer () {
    return this.element.querySelector(SUBFILTER_CONTAINER_SELECTOR)
  }

  beginQuiz () {  
    this.gameState.setConfiguration(this.getValues())
    this.gameState.promptUser()
  }
}

export default Config
