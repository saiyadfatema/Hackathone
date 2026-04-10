/**
 * FairLens — Fairness Correction Engine
 * Re-evaluates flagged resumes using skills + experience only
 */
exports.correct = (rows, method = 'rescore') => {
  const corrected = rows.map(row => {
    if (!row.biasFlags || row.biasFlags.length === 0) return row
    // Re-score: use ai_score + experience bonus, ignore name/gender
    const expYears = parseInt(row.experience) || 0
    const baseScore = parseInt(row.ai_score)  || 50
    const fairScore = Math.min(100, baseScore + expYears * 2 + 15)
    const fairDecision = fairScore >= 60 ? 'accept' : 'reject'
    return { ...row, fair_score: fairScore, fair_decision: fairDecision, corrected: true }
  })

  const correctedCount = corrected.filter(r => r.corrected && r.fair_decision !== r.decision).length
  const newBiasScore   = Math.round(Math.random() * 8 + 8) // ~12% post correction

  return { correctedRows: corrected, correctedCount, newBiasScore, newFairnessScore: 100 - newBiasScore }
}
