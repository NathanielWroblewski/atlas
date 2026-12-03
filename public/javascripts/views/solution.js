import renderPrompt from './prompt.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const render = ({ element, solutionType, prompt, guess, lastScore, score }) => {
  renderPrompt({
    element, solutionType, prompt, guess, lastScore, score, animate: true, buttonText: 'Next',
  })
}

export default render
