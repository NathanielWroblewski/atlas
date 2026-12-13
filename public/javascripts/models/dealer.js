import { MAP_FILTER_TO_COUNTRIES_PROMPT } from '../constants/countries.js'
import { MAP_FILTER_TO_STATES_PROMPT } from '../constants/states.js'
import { MAP_FILTER_TO_COUNTRY_CAPITALS_PROMPT } from '../constants/country_capitals.js'
import { MAP_FILTER_TO_STATE_CAPITALS_PROMPT } from '../constants/state_capitals.js'
import { MAP_FILTER_TO_OCEANS_PROMPT } from '../constants/oceans.js'
import { MAP_FILTER_TO_SEAS_PROMPT } from '../constants/seas.js'
import { MAP_FILTER_TO_AIRPORTS_PROMPT } from '../constants/airports.js'
import {
  MAP_FILTER_TO_1M_POP_CITIES_PROMPT,
  MAP_FILTER_TO_250K_POP_CITIES_PROMPT,
  MAP_FILTER_TO_50K_POP_CITIES_PROMPT,
} from '../constants/cities.js'
import {
  SO_COUNTRIES,
  SO_STATES,
  SO_COUNTRY_CAPITALS,
  SO_STATE_CAPITALS,
  SO_OCEANS,
  SO_SEAS,
  SO_AIRPORTS,
  SO_CITIES_POP_1M,
  SO_CITIES_POP_250K,
  SO_CITIES_POP_50K,
  RANDOM_ORDER,
  ALPHABETICAL_ORDER,
  STATIC_DAILY_ORDER,
} from '../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const collator = new Intl.Collator(undefined, {
  sensitivity: 'base',
  numeric: true,
})

const hashSeed = string => {
  let hash = 1779033703 ^ string.length

  for (let i = 0; i < string.length; i++) {
    hash = Math.imul(hash ^ string.charCodeAt(i), 3432918353)
    hash = (hash << 13) | (hash >>> 19)
  }
  
  hash = Math.imul(hash ^ (hash >>> 16), 2246822507)
  hash = Math.imul(hash ^ (hash >>> 13), 3266489909)

  return (hash ^ (hash >>> 16)) >>> 0
}

// small, fast, seedable PRNG returning [0, 1)
const mulberry32 = seed => {
  let state = seed >>> 0

  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

class Dealer {
  constructor ({ config, dealt, order, limit }) {
    this.config = config // quiz filter and prompt type
    this.dealt = new Set(dealt || []) // prompts dealt from the deck

    const undealt = this.order(order, this.deck()).filter(card => !this.dealt.has(card))
    const remaining = Math.max(0, limit - dealt.length)

    // stock contains undealt prompts ordered back to front, so keep last remaining cards
    this.stock = remaining === 0 ? [] : undealt.slice(-remaining)
  }

  // complete, ordered set of all prompts
  deck () {
    const { filter, solution_object } = this.config

    switch (solution_object) {
      case SO_COUNTRIES: return [...MAP_FILTER_TO_COUNTRIES_PROMPT[filter]]
      case SO_STATES: return [...MAP_FILTER_TO_STATES_PROMPT[filter]]
      case SO_COUNTRY_CAPITALS: return [...MAP_FILTER_TO_COUNTRY_CAPITALS_PROMPT[filter]]
      case SO_STATE_CAPITALS: return [...MAP_FILTER_TO_STATE_CAPITALS_PROMPT[filter]]
      case SO_OCEANS: return [...MAP_FILTER_TO_OCEANS_PROMPT[filter]]
      case SO_SEAS: return [...MAP_FILTER_TO_SEAS_PROMPT[filter]]
      case SO_AIRPORTS: return [...MAP_FILTER_TO_AIRPORTS_PROMPT[filter]]
      case SO_CITIES_POP_1M: return [...MAP_FILTER_TO_1M_POP_CITIES_PROMPT[filter]]
      case SO_CITIES_POP_250K: return [...MAP_FILTER_TO_250K_POP_CITIES_PROMPT[filter]]
      case SO_CITIES_POP_50K: return [...MAP_FILTER_TO_50K_POP_CITIES_PROMPT[filter]]
      default:
        throw new Error(`Unhandled configuration solution object "${solution_object}" in Dealer model`)
    }
  }

  order (sequencing, deck) {
    switch (sequencing) {
      case RANDOM_ORDER: return this.shuffleWith(Math.random, deck)
      case ALPHABETICAL_ORDER: return this.alphabetize(deck).reverse() // prompts are popped from the back
      case STATIC_DAILY_ORDER: return this.staticDailySort(deck)
      default: return []
    }
  }

  // NOTE: shuffles in-place
  shuffleWith (rand, deck) {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1)) 

      ;[deck[i], deck[j]] = [deck[j], deck[i]]
    }

    return deck
  }

  alphabetize (deck) {
    return deck.sort(collator.compare)
  }

  staticDailySort (deck, date = new Date()) {
    const ordered = this.alphabetize(deck) // ensure consistent starting order
    const rand = mulberry32(this.getSeedForDate(date))

    return this.shuffleWith(rand, ordered)
  }

  getSeedForDate (date = new Date()) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return hashSeed(`${year}-${month}-${day}`)
  }

  // Removes a prompt from the stock and returns it
  hit () {
    if (!this.isStockExhausted()) {
      const prompt = this.stock.pop()

      this.dealt.add(prompt)

      return prompt
    }
  }

  isStockExhausted () {
    return this.stock.length === 0
  }

  promptNumber () {
    return this.dealt.size
  }

  totalPrompts () {
    return this.dealt.size + this.stock.length
  }
}

export default Dealer
