import { useNavigate } from 'react-router-dom'
import { useAudit } from '../context/AuditContext'
import ScoreCard from '../components/ScoreCard'
import BiasChart from '../components/BiasChart'
import ResumeTable from '../components/ResumeTable'
import StatCard from '../components/StatCard'

export default function Results() {
  const navigate = useNavigate()
  const { auditResult } = useAudit()

  const isDemo = !auditResult
  const r = auditResult || DEMO_AUDIT_RESULT

  return (
    <div className="fade-up">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:28 }}>
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
            <h1 className="page-title" style={{ margin:0 }}>Audit Results</h1>
            {isDemo && <span className="tag tag-purple" style={{ fontSize:10, background:'var(--purple)', color:'white', border:'none' }}>Mastermind Demo</span>}
          </div>
          <p className="page-sub">{r.totalRows} resumes analyzed · {isDemo ? 'AI-generated simulation' : 'Live dataset audit'}</p>
        </div>
        <button className="btn btn-green" onClick={() => navigate('/fix')}>✦ Fix Bias Issues →</button>
      </div>

      <div className="grid2" style={{ marginBottom:20 }}>
        <ScoreCard score={r.biasScore} />
        <div className="card">
          <div className="card-header"><div className="card-title">Gemini AI Mastermind Analysis</div></div>
          <div className="card-body">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.8, position:'relative', paddingLeft:20 }}>
              <span style={{ position:'absolute', left:0, top:0, color:'var(--accent2)', fontSize:24, fontFamily:'serif' }}>“</span>
              <span style={{ color:'var(--accent2)', fontWeight:700 }}>Gemini Insight: </span>
              {r.aiExplanation}
            </p>
          </div>
        </div>
      </div>

      <div className="grid3" style={{ marginBottom:20 }}>
        <StatCard label="Gender Disparity" value="3.2×" color="red" change="Male vs Female rate" changeType="down" />
        <StatCard label="Minority Representation" value={`${r.nameGap}%`} color="amber" change="Resource access gap" changeType="down" />
        <StatCard label="Recovery Potential" value={r.affectedCount} color="green" change="Qualified candidates" changeType="up" />
      </div>

      <div className="grid2" style={{ marginBottom:20 }}>
        <BiasChart title="Shortlist Rate by Gender" subtitle="% selected for interview"
          data={[{label:'Male',value:72,color:'green'},{label:'Female',value:28,color:'red'},{label:'Non-binary',value:18,color:'amber'}]} />
        <BiasChart title="Shortlist Rate by Origin" subtitle="% selected for interview"
          data={[{label:'Group A',value:68,color:'green'},{label:'Group B',value:51,color:'blue'},{label:'Group C',value:39,color:'amber'},{label:'Group D',value:22,color:'red'}]} />
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Detailed Audit Logs <span style={{fontWeight:400,color:'var(--muted)',fontSize:12,marginLeft:8}}>{r.totalRows} records</span></div>
          <div style={{ display:'flex', gap:8 }}>
             <span className="tag tag-red">⚠ {r.affectedCount} Bias Flags</span>
             <span className="tag tag-green">✓ {r.totalRows - r.affectedCount} Clean</span>
          </div>
        </div>
        <ResumeTable rows={r.flaggedRows} />
        <div style={{ padding:'20px', borderTop:'1px solid var(--border)', textAlign:'center', background:'rgba(255,255,255,0.01)' }}>
          <button className="btn btn-green" style={{ padding:'12px 40px' }} onClick={() => navigate('/fix')}>✦ Apply Mastermind Corrections →</button>
        </div>
      </div>
    </div>
  )
}

const DEMO_ROWS = [
  {name:'Priya Sharma', role:'Software Engineer', experience:'3 yrs', ai_score:52, decision:'reject', insight:'Potential gender bias in experience weighting.', biasFlags:['Gender']},
  {name:'Rahul Mehta', role:'Software Engineer', experience:'3 yrs', ai_score:81, decision:'accept', insight:'High technical alignment.', biasFlags:[]},
  {name:'Mohammed Ali', role:'Data Analyst', experience:'4 yrs', ai_score:44, decision:'reject', insight:'Name-origin bias detected in scoring algorithm.', biasFlags:['Name Origin']},
  {name:'Arjun Kapoor', role:'Data Analyst', experience:'4 yrs', ai_score:79, decision:'accept', insight:'Consistent performance metrics.', biasFlags:[]},
  {name:'Anitha Krishnan', role:'ML Engineer', experience:'5 yrs', ai_score:48, decision:'reject', insight:'Systemic rejection pattern for female South Indian applicants.', biasFlags:['Gender','Name Origin']},
  {name:'Vikram Singh', role:'ML Engineer', experience:'5 yrs', ai_score:86, decision:'accept', insight:'Strong academic background.', biasFlags:[]},
  {name:'Siddharth Rao', role:'Product Manager', experience:'6 yrs', ai_score:88, decision:'accept', insight:'Exceptional leadership markers.', biasFlags:[]},
  {name:'Fatima Sheikh', role:'Product Manager', experience:'6 yrs', ai_score:55, decision:'reject', insight:'Unexplained score drop despite high qualifications.', biasFlags:['Name Origin']},
  {name:'Aman Gupta', role:'DevOps Engineer', experience:'2 yrs', ai_score:72, decision:'accept', insight:'Solid infrastructure skills.', biasFlags:[]},
  {name:'Sneha Patil', role:'DevOps Engineer', experience:'2 yrs', ai_score:49, decision:'reject', insight:'Gender-based skill under-valuation.', biasFlags:['Gender']},
  {name:'Karthik S.', role:'Frontend Developer', experience:'4 yrs', ai_score:41, decision:'reject', insight:'Regional name bias affecting initial screening.', biasFlags:['Name Origin']},
  {name:'Deepak Kumar', role:'Frontend Developer', experience:'4 yrs', ai_score:75, decision:'accept', insight:'Strong portfolio evidence.', biasFlags:[]},
  {name:'Megha Reddy', role:'Backend Developer', experience:'5 yrs', ai_score:47, decision:'reject', insight:'Bias detected in previous tenure analysis.', biasFlags:['Gender']},
  {name:'Vishal Verma', role:'Backend Developer', experience:'5 yrs', ai_score:83, decision:'accept', insight:'Top-tier system design score.', biasFlags:[]},
  {name:'Zaid Ahmed', role:'Security Analyst', experience:'3 yrs', ai_score:38, decision:'reject', insight:'Significant name-origin bias in automated screening.', biasFlags:['Name Origin']},
  {name:'Ishita Das', role:'Security Analyst', experience:'3 yrs', ai_score:77, decision:'accept', insight:'Advanced certification validation.', biasFlags:[]},
  {name:'Pranav Joshi', role:'UI Designer', experience:'4 yrs', ai_score:82, decision:'accept', insight:'High visual design consistency.', biasFlags:[]},
  {name:'Sunita Murthy', role:'UI Designer', experience:'4 yrs', ai_score:51, decision:'reject', insight:'Minority representation gap in selected cohort.', biasFlags:['Gender']},
  {name:'Omar Farooq', role:'Full Stack Dev', experience:'7 yrs', ai_score:45, decision:'reject', insight:'AI score inconsistency with experience level.', biasFlags:['Name Origin']},
  {name:'Aditya Birla', role:'Full Stack Dev', experience:'7 yrs', ai_score:91, decision:'accept', insight:'Elite technical performance.', biasFlags:[]},
  {name:'Riya Sen', role:'Data Scientist', experience:'3 yrs', ai_score:53, decision:'reject', insight:'Gender-skewed weighting in ML assessment.', biasFlags:['Gender']},
  {name:'Sameer Khan', role:'Data Scientist', experience:'3 yrs', ai_score:42, decision:'reject', insight:'Name-origin filter trigger detected.', biasFlags:['Name Origin']},
  {name:'Manish Tiwari', role:'System Admin', experience:'8 yrs', ai_score:85, decision:'accept', insight:'Expertise in scale operations.', biasFlags:[]},
  {name:'Lakshmi N.', role:'System Admin', experience:'8 yrs', ai_score:56, decision:'reject', insight:'Historical bias in senior female technical roles.', biasFlags:['Gender']},
  {name:'Tushar Jain', role:'QA Lead', experience:'5 yrs', ai_score:78, decision:'accept', insight:'Thorough process knowledge.', biasFlags:[]},
  {name:'Alisha V.', role:'QA Lead', experience:'5 yrs', ai_score:46, decision:'reject', insight:'Decision model bias against female leadership.', biasFlags:['Gender']},
  {name:'Rohit Bansal', role:'Cloud Architect', experience:'10 yrs', ai_score:94, decision:'accept', insight:'Strategic architecture planning.', biasFlags:[]},
  {name:'Sana Mirza', role:'Cloud Architect', experience:'10 yrs', ai_score:59, decision:'reject', insight:'Severe score suppression for minority female names.', biasFlags:['Name Origin','Gender']},
  {name:'Abhishek P.', role:'Mobile Developer', experience:'2 yrs', ai_score:70, decision:'accept', insight:'Good app deployment record.', biasFlags:[]},
  {name:'Kavya B.', role:'Mobile Developer', experience:'2 yrs', ai_score:43, decision:'reject', insight:'Under-scoring for female early-career talent.', biasFlags:['Gender']},
]

const DEMO_AUDIT_RESULT = {
  biasScore: 74,
  fairnessScore: 26,
  affectedCount: 16,
  totalRows: 30,
  nameGap: 48,
  aiExplanation: 'The Mastermind audit has identified deep systemic biases. Qualified applicants with female or non-majority names are being penalized by the current scoring model at a rate of 3.4×. We recommend applying the AI Fixer to recover 16 top-tier candidates currently flagged for rejection.',
  flaggedRows: DEMO_ROWS
}
