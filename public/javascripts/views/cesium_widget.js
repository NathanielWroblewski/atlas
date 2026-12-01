// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const render = widget => {
  const DPR = Math.min(window.devicePixelRatio || 1, 2)

  widget.resolutionScale = DPR
}

export default render
