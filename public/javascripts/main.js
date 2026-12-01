import GameState from './models/game_state.js'
import Router from './routers/router.js'
import Globe from './controllers/globe.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const cesium = window.Cesium
const loading = document.querySelector('.loading')
const globe = new Globe({ element: '#globe', loading, cesium })

const element = document.querySelector('.banner')
const gameState = new GameState({})
const router = new Router({ element, gameState, globe })

globe.render()
globe.setListeners()
router.update()
