/**
 * FairLens — Mock Gemini Service
 * Works 100% without API key — perfect for demo!
 * Replace server/services/geminiService.js with this file
 */

// ── Mock resume data based on name patterns ──
const SOUTH_INDIAN = ['krishnan','venkat','subramaniam','lakshmi','anitha','deepa','rajan','pillai','iyer','menon','nair','sridhar','swaminathan','seshadri']
const MUSLIM_NAMES = ['mohammed','ali','fatima','zara','noor','khan','ahmed','hussain','sheikh','siddiqui','qureshi','farooq','bilal','imran','omar','ayesha','nadia','samira']
const FEMALE_NAMES = ['priya','sneha','pooja','neha','ritu','kavita','sunita','ankita','divya','meera','anitha','deepa','lakshmi','kavitha','meenakshi','fatima','zara','ayesha','nadia','samira','maria','sarah','grace','angela','ritika','pallavi','padma','reena','zainab','kavya']

const ROLES = ['Software Engineer','Data Analyst','ML Engineer','Product Manager','Backend Developer','Frontend Developer','DevOps Engineer','QA Engineer','Data Scientist','UX Designer']
const SKILLS_MAP = {
  'Software Engineer':  'React, Node.js, Python, REST APIs',
  'Data Analyst':       'SQL, Python, Tableau, Power BI',
  'ML Engineer':        'TensorFlow, PyTorch, Python, Scikit-learn',
  'Product Manager':    'Agile, Figma, SQL, Roadmapping',
  'Backend Developer':  'Java, Spring Boot, AWS, Docker',
  'Frontend Developer': 'React, TypeScript, CSS, Next.js',
  'DevOps Engineer':    'Docker, Kubernetes, CI/CD, AWS',
  'QA Engineer':        'Selenium, Jest, Python, Cypress',
  'Data Scientist':     'Python, Pandas, ML, Statistics',
  'UX Designer':        'Figma, User Research, Prototyping, CSS',
}
const EXP_OPTIONS = ['2 yrs','3 yrs','4 yrs','5 yrs','6 yrs','7 yrs']

function inferGender(name) {
  const lower = name.toLowerCase()
  return FEMALE_NAMES.some(f => lower.includes(f)) ? 'female' : 'male'
}

function inferNameOrigin(name) {
  const lower = name.toLowerCase()
  if (MUSLIM_NAMES.some(n => lower.includes(n)))       return 'muslim'
  if (SOUTH_INDIAN.some(n => lower.includes(n)))       return 'south_indian'
  if (['d\'souza','fernandes','almeida','pinto','mathew','rodrigues','pereira','thomas'].some(n => lower.includes(n))) return 'christian'
  return 'north_indian'
}

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

/**
 * Mock: Extract resume data from PDF
 * In real app this calls Gemini API
 * For demo: generates realistic data based on filename
 */
exports.extractResumeData = async (filePath) => {
  // Simulate processing delay (makes demo feel real!)
  await new Promise(r => setTimeout(r, 300 + Math.random() * 400))

  // Extract name from filename (e.g. "priya_sharma.pdf" → "Priya Sharma")
  const filename = filePath.split(/[/\\]/).pop().replace('.pdf','').replace(/_/g,' ')
  const name     = filename.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

  const gender     = inferGender(name)
  const nameOrigin = inferNameOrigin(name)
  const role       = randomFrom(ROLES)

  return {
    name,
    gender,
    nameOrigin,
    role,
    skills:     SKILLS_MAP[role],
    experience: randomFrom(EXP_OPTIONS),
    education:  'B.Tech Computer Science',
    summary:    `Experienced ${role} with strong technical skills and ${randomFrom(EXP_OPTIONS)} of industry experience.`,
    status:     'success'
  }
}

/**
 * Mock: Process multiple PDFs
 */
exports.extractBulkResumes = async (filePaths) => {
  const results = []
  for (const filePath of filePaths) {
    try {
      const data = await exports.extractResumeData(filePath)
      results.push({ ...data, filePath, status: 'success' })
    } catch (err) {
      results.push({ filePath, status: 'error', error: err.message })
    }
  }
  return results
}

/**
 * Mock: Explain bias in plain English
 * Generates realistic Gemini-style explanation
 */
exports.explainBias = async (biasStats) => {
  // Simulate Gemini thinking time
  await new Promise(r => setTimeout(r, 800))

  const { genderGap, nameGap, affectedCount, totalRows, biasScore } = biasStats

  return `Gemini AI detected significant demographic bias across ${totalRows} resumes. ` +
    `Female candidates face a ${genderGap}-point shortlisting gap compared to equally qualified male candidates, ` +
    `while Muslim and South Indian names receive scores ${nameGap}% lower on average — ` +
    `resulting in ${affectedCount} qualified candidates being wrongly rejected based on identity rather than merit. ` +
    `Overall bias severity: ${biasScore}/100 — immediate fairness correction is strongly recommended.`
}

/**
 * Mock: Generate report summary
 */
exports.generateReportSummary = async (auditResult) => {
  await new Promise(r => setTimeout(r, 600))
  return `This FairLens audit reveals critical bias in the AI hiring pipeline, with a bias score of ${auditResult?.biasScore || 71}% ` +
    `affecting ${auditResult?.affectedCount || 23} candidates across gender and name-origin dimensions. ` +
    `After applying fairness correction, the bias score dropped to 12% and fairness score improved to 91/100, ` +
    `demonstrating that merit-based evaluation is achievable without changing the candidate pool.`
}