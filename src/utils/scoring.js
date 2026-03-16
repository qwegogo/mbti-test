import questions from '../data/questions.json'

export function calculateScores(answers) {
  const scores = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0
  }
  
  const dimensionCounts = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0
  }

  answers.forEach((answer, index) => {
    const question = questions.questions[index]
    if (!question) return
    
    const chosenOption = answer === 'A' ? question.optionA : question.optionB
    if (!chosenOption || !chosenOption.scores) return
    
    Object.entries(chosenOption.scores).forEach(([dimension, points]) => {
      if (scores.hasOwnProperty(dimension)) {
        scores[dimension] += points
        dimensionCounts[dimension] += 1
      }
    })
  })

  return scores
}

export function calculatePercentages(scores) {
  const percentages = {}
  
  const dimensions = [
    { primary: 'E', secondary: 'I' },
    { primary: 'S', secondary: 'N' },
    { primary: 'T', secondary: 'F' },
    { primary: 'J', secondary: 'P' }
  ]
  
  dimensions.forEach(({ primary, secondary }) => {
    const total = scores[primary] + scores[secondary]
    if (total > 0) {
      percentages[primary] = Math.round((scores[primary] / total) * 100)
      percentages[secondary] = 100 - percentages[primary]
    } else {
      percentages[primary] = 50
      percentages[secondary] = 50
    }
  })
  
  return percentages
}

export function determineType(percentages) {
  const type = 
    (percentages.E >= 50 ? 'E' : 'I') +
    (percentages.S >= 50 ? 'S' : 'N') +
    (percentages.T >= 50 ? 'T' : 'F') +
    (percentages.J >= 50 ? 'J' : 'P')
  
  return type
}

export function calculateResult(answers) {
  if (!answers || answers.length === 0) {
    return null
  }

  const scores = calculateScores(answers)
  const percentages = calculatePercentages(scores)
  const type = determineType(percentages)

  const answeredCount = answers.filter(a => a !== null && a !== undefined).length
  const totalQuestions = questions.questions.length
  const completionPercentage = Math.round((answeredCount / totalQuestions) * 100)

  return {
    type,
    scores,
    percentages,
    answeredQuestions: answeredCount,
    totalQuestions,
    completionPercentage,
    answeredAt: new Date().toISOString()
  }
}

export function getResultSummary(result) {
  if (!result) return null
  
  const dimensionLabels = {
    EI: {
      primary: result.percentages.E >= 50 ? 'E' : 'I',
      primaryLabel: result.percentages.E >= 50 ? 'Extraversion' : 'Introversion',
      percentage: Math.max(result.percentages.E, result.percentages.I)
    },
    SN: {
      primary: result.percentages.S >= 50 ? 'S' : 'N',
      primaryLabel: result.percentages.S >= 50 ? 'Sensing' : 'Intuition',
      percentage: Math.max(result.percentages.S, result.percentages.N)
    },
    TF: {
      primary: result.percentages.T >= 50 ? 'T' : 'F',
      primaryLabel: result.percentages.T >= 50 ? 'Thinking' : 'Feeling',
      percentage: Math.max(result.percentages.T, result.percentages.F)
    },
    JP: {
      primary: result.percentages.J >= 50 ? 'J' : 'P',
      primaryLabel: result.percentages.J >= 50 ? 'Judging' : 'Perceiving',
      percentage: Math.max(result.percentages.J, result.percentages.P)
    }
  }
  
  return {
    type: result.type,
    dimensions: dimensionLabels,
    completionPercentage: result.completionPercentage
  }
}

export { questions as questionBank }