/**
 * FairLens — Bias Detection Engine
 * Computes demographic parity gaps across gender and name-origin groups
 */

const SOUTH_INDIAN_NAMES = ['krishna','venkat','subramaniam','lakshmi','anitha','deepa','rajan','karthik','priya']
const MUSLIM_NAMES       = ['mohammed','ali','fatima','zara','noor','khan','ahmed']

function inferNameOrigin(name) {
  const lower = name.toLowerCase()
  if (MUSLIM_NAMES.some(n => lower.includes(n)))       return 'muslim'
  if (SOUTH_INDIAN_NAMES.some(n => lower.includes(n))) return 'south_indian'
  return 'other'
}

function groupStats(rows, groupFn) {
  const groups = {}
  rows.forEach(row => {
    const group = groupFn(row)
    if (!groups[group]) groups[group] = { total: 0, selected: 0 }
    groups[group].total++
    if (row.decision === 'accept') groups[group].selected++
  })
  return Object.fromEntries(
    Object.entries(groups).map(([k, v]) => [k, {
      total: v.total,
      selected: v.selected,
      rate: v.total > 0 ? Math.round((v.selected / v.total) * 100) : 0
    }])
  )
}

exports.analyze = (rows) => {
  const genderStats     = groupStats(rows, r => (r.gender || 'unknown').toLowerCase())
  const nameOriginStats = groupStats(rows, r => inferNameOrigin(r.name || ''))

  // Compute parity gaps
  const genderRates  = Object.values(genderStats).map(g => g.rate)
  const nameRates    = Object.values(nameOriginStats).map(g => g.rate)
  const genderGap    = Math.max(...genderRates) - Math.min(...genderRates)
  const nameGap      = Math.max(...nameRates)   - Math.min(...nameRates)

  // Overall bias score = weighted average of gaps
  const biasScore    = Math.round((genderGap * 0.5 + nameGap * 0.5))
  const fairnessScore = Math.max(0, 100 - biasScore)

  // Flag biased rows
  const flaggedRows = rows.map(row => {
    const flags = []
    const origin = inferNameOrigin(row.name || '')
    const gender = (row.gender || '').toLowerCase()
    if (row.decision === 'reject') {
      if (gender === 'female' || gender === 'non-binary') flags.push('Gender')
      if (origin === 'south_indian' || origin === 'muslim') flags.push('Name Origin')
    }
    return { ...row, biasFlags: flags }
  })

  const affectedCount = flaggedRows.filter(r => r.biasFlags.length > 0).length

  return {
    biasScore,
    fairnessScore,
    genderStats,
    nameOriginStats,
    genderGap,
    nameGap,
    affectedCount,
    totalRows: rows.length,
    flaggedRows
  }
}
