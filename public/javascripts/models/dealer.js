import { MAP_FILTER_TO_COUNTRIES_PROMPT } from '../constants/countries.js'
import { MAP_FILTER_TO_STATES_PROMPT } from '../constants/states.js'
import { MAP_FILTER_TO_COUNTRY_CAPITALS_PROMPT } from '../constants/country_capitals.js'
import { MAP_FILTER_TO_STATE_CAPITALS_PROMPT } from '../constants/state_capitals.js'
import { SO_COUNTRIES, SO_STATES, SO_COUNTRY_CAPITALS, SO_STATE_CAPITALS } from '../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

class Dealer {
  constructor ({ config }) {
    this.config = config // quiz filter and prompt type
    this.stock = this.shuffle(this.deck()) // stock contains undealt prompts
    this.dealt = [] // prompts dealt from the deck
  }

  // complete, ordered set of all prompts
  deck () {
    const { filter, solution_object } = this.config

    switch (solution_object) {
      case SO_COUNTRIES: return [...MAP_FILTER_TO_COUNTRIES_PROMPT[filter]]
      case SO_STATES: return [...MAP_FILTER_TO_STATES_PROMPT[filter]]
      case SO_COUNTRY_CAPITALS: return [...MAP_FILTER_TO_COUNTRY_CAPITALS_PROMPT[filter]]
      case SO_STATE_CAPITALS: return [...MAP_FILTER_TO_STATE_CAPITALS_PROMPT[filter]]
      default:
        throw new Error(`Unhandled configuration solution object "${solution_object}" in Dealer model`)
    }
  }

  // NOTE: shuffles in-place
  shuffle (deck) {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1)); // need semicolon given next line starts with [

      [deck[i], deck[j]] = [deck[j], deck[i]]
    }

    return deck
  }

  // Removes a prompt from the stock, adds it to dealt, and returns the prompt
  hit () {
    if (!this.isStockExhausted()) {
      const prompt = this.stock.pop()
      this.dealt.push(prompt)

      return prompt
    }
  }

  isStockExhausted () {
    return this.stock.length === 0
  }

  last () {
    return this.dealt[this.dealt.length - 1]
  }
}

export default Dealer
