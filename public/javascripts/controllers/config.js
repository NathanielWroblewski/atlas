import Base from './base.js'
import renderConfig from '../views/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

class Config extends Base {
  render ({ element }) {
    renderConfig({ element })
  }

  setListeners ({ gameState }) {
    this.handleSubmit = event => {
      event.preventDefault()

      this.updateConfig(gameState)
    }
    
    document.addEventListener('submit', this.handleSubmit)
  }

  getValues () {
    try {
      const form = document.querySelector('.quiz-config')
      const data = new FormData(form)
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

  updateConfig (gameState) {
    const configValues = this.getValues()
  
    gameState.setConfiguration(configValues)
    gameState.populateQuestionBank() // push validation check into gameState
    gameState.promptUser() // push validation check into gameState
  }

  removeListeners () {
    document.removeEventListener('submit', this.handleSubmit)
  }
}

export default Config
