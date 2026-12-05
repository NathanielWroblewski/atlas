import { ST_NAME, STATIC_DAILY_ORDER } from '../constants/config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const renderShare = ({
  limit,
  order,
  filter,
  percentage,
  solutionType,
  solutionObject,
  showBorders,
  score,
  totalPoints,
  date
}) => {
  const percent = percentage.toFixed(1) + '%'
  const mode = solutionType === ST_NAME ? 'naming' : 'pinpointing'
  const count = limit === Infinity ? 'all' : limit
  const seq = order === STATIC_DAILY_ORDER ? `daily (${date})` : order
  const obj = solutionObject.replace('_', ' ')
  const region = filter === 'none' ? 'anywhere' : `in ${filter.replace('_', ' ')}`
  const borders = showBorders ? 'with' : 'without'
  const cta = score === totalPoints ? 'match' : 'top'
  const progress = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100].reduce((memo, threshold) => {
    return memo += percentage >= threshold ? '🟩' : '⬜'
  }, '')
  
  return `
🌎 I got ${percent} ${mode} ${count} ${seq} ${obj} ${region} ${borders} borders
Can you ${cta} that?
${progress}
Play at www.nathaniel.ai/atlas
  `.trim()
}

export default renderShare
