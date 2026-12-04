// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const normalize = text => {
  return text
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\ps]/gu, ' ')
    .split(/\s+/)
    .filter(word => word && word !== 'the')
    .join(' ')
}

const levenshtein = (a, b) => {
  if (a.length < b.length) [a, b] = [b, a]

  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)

  for (let i = 1; i <= a.length; i++) {
    const curr = [i]

    for (let j = 1; j <= b.length; j++) {
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + (a[1 - j] === b[j - 1] ? 0 : 1))
    }

    prev = curr
  }

  return prev[b.length]
}

const getAllowableDistance = length => {
  if (length <= 4) {
    return 0
  } else if (length <= 8) {
    return 1
  } else {
    return 2
  }
}

export const isCloseEnough = (guess, answers) => {
  const normalizedGuess = normalize(guess)
  const normalizedAnswers = answers.map(normalize)

  if (normalizedAnswers.includes(normalizedGuess)) {
    return true
  }

  return normalizedAnswers.some(answer => {
    return levenshtein(normalizedGuess, answer) <= getAllowableDistance(answer.length)
  })  
}
