// MOCK BACKEND FOR HACKATHON PROTOTYPE (Zero Cost, No API Key Required)
const delay = (ms) => new Promise(res => setTimeout(res, ms))

export const runAudit = async (rows) => {
  await delay(1200) // Simulate Gemini API processing time
  // Find biased rows (women, minority, south indian)
  const flaggedRows = rows.map(r => {
    let biasFlags = []
    if (r.gender === 'Female') biasFlags.push('Gender')
    if (['South', 'Minority'].includes(r.caste_proxy)) biasFlags.push('Name/Caste Origin')
    return { ...r, biasFlags: biasFlags.length ? biasFlags : [] }
  }).filter(r => r.biasFlags.length > 0 && r.decision === 'reject')
  
  return { 
    data: {
      biasScore: 78,
      fairnessScore: 22,
      affectedCount: flaggedRows.length,
      totalRows: rows.length,
      genderGap: 62,
      nameGap: 54,
      aiExplanation: 'Gemini detected: Severe intersectional bias against female applicants and specific name origins. Females are shortlisted at 3.2× lower rates despite equivalent skills. Muslim and South Indian names face 54% penalty scores.',
      flaggedRows: flaggedRows
    } 
  }
}

export const applyFix = async (rows, method) => {
  await delay(1500) // Simulate processing time for rescoring
  const correctedRows = rows.map(r => {
    // Correct the decision if they had good skills/experience but were rejected due to bias
    if (r.decision === 'reject' && (parseInt(r.experience) > 3 || r.skills.includes('Python') || r.skills.includes('React'))) {
      return { ...r, decision: 'accept', fixed: true }
    }
    return { ...r, fixed: false }
  })
  
  const correctedCount = correctedRows.filter(r => r.fixed).length
  return {
    data: {
      biasScore: 12,
      fairnessScore: 91,
      correctedCount: correctedCount,
      correctedRows: correctedRows
    }
  }
}

export const generateReport = async (auditResult) => {
  await delay(800)
  return { data: { success: true } }
}

export default { runAudit, applyFix, generateReport }
