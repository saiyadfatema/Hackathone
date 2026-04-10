import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBiasAudit } from '../hooks/useBiasAudit'
import { useAudit } from '../context/AuditContext'

const STEPS = ['Parsing demographic signals...','Computing approval rates by gender...','Analyzing name-origin patterns...','Running intersectional checks...','Calculating fairness metrics...','Generating Gemini AI analysis...']

export default function Audit() {
  const navigate = useNavigate()
  const { dataset, isAuditing } = useAudit()
  const { audit } = useBiasAudit()
  const [step, setStep] = useState(-1)
  const [done, setDone] = useState(false)

  const start = async () => {
    let i = 0
    const iv = setInterval(() => { setStep(i); i++; if (i >= STEPS.length) clearInterval(iv) }, 500)
    const result = await audit()
    setTimeout(() => { setDone(true); if(result) setTimeout(() => navigate('/results'), 800) }, STEPS.length * 500 + 300)
  }

  return (
    <div className="fade-up">
      <h1 className="page-title">Bias Audit</h1>
      <p className="page-sub">Configure and run your bias audit using Gemini AI.</p>

      {!isAuditing && !done ? (
        <div style={{ display:'grid', gridTemplateColumns:'1fr 300px', gap:24 }}>
          <div className="card">
            <div className="card-header"><div className="card-title">⚙️ Audit Configuration</div></div>
            <div className="card-body">
              <div style={{ marginBottom:16 }}>
                <label style={{ fontSize:12, color:'var(--muted)', display:'block', marginBottom:6 }}>Fairness Metric</label>
                <select style={{ width:'100%', padding:'10px 14px', background:'var(--bg3)', border:'1px solid var(--border2)', borderRadius:8, color:'var(--text)', fontSize:13, fontFamily:'var(--font)' }}>
                  <option>Demographic Parity — equal shortlist rates across groups</option>
                  <option>Equal Opportunity — equal true positive rates</option>
                </select>
              </div>
              <div style={{ marginBottom:16 }}>
                <label style={{ fontSize:12, color:'var(--muted)', display:'block', marginBottom:8 }}>Detect bias across</label>
                <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
                  {['Gender','Name origin','Age','Caste proxy','Religion'].map(t => (
                    <button key={t} style={{ padding:'6px 14px', border:'1px solid var(--accent)', borderRadius:20, fontSize:12, color:'var(--accent2)', background:'rgba(108,92,231,.1)', cursor:'pointer' }}>{t}</button>
                  ))}
                </div>
              </div>
              <button className="btn btn-primary" style={{ width:'100%', padding:14, fontSize:14, marginTop:8 }}
                onClick={start} disabled={!dataset}>
                {dataset ? '🔍 Run Bias Audit with Gemini AI' : '⚠ Load a dataset first'}
              </button>
              {!dataset && <p style={{ fontSize:12, color:'var(--red)', marginTop:8, textAlign:'center' }}>Please upload a dataset first</p>}
            </div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <div className="card">
              <div className="card-header"><div className="card-title">Dataset</div></div>
              <div className="card-body" style={{ fontSize:13 }}>
                {dataset ? (
                  <><div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}><span style={{color:'var(--muted)'}}>Records</span><strong>{dataset.length}</strong></div>
                  <div style={{ display:'flex', justifyContent:'space-between' }}><span style={{color:'var(--muted)'}}>Status</span><span className="tag tag-green">✓ Ready</span></div></>
                ) : <div style={{color:'var(--muted)'}}>No dataset loaded</div>}
              </div>
            </div>
            <div className="card">
              <div className="card-header"><div className="card-title">Checks to run</div></div>
              <div className="card-body">
                {['Demographic parity gap','Name-origin disparity','Gender approval ratio','Age exclusion rate','Gemini AI explanation'].map(c => (
                  <div key={c} style={{ fontSize:12, color:'var(--muted)', marginBottom:8 }}>✦ {c}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="card-body" style={{ textAlign:'center', padding:'60px 40px' }}>
            {done ? <div style={{ fontSize:40, marginBottom:16 }}>✅</div> : <div className="spinner" style={{ margin:'0 auto 20px' }}/>}
            <div style={{ fontFamily:'var(--font-heading)', fontSize:20, fontWeight:700, marginBottom:8 }}>{done ? 'Audit complete!' : 'Scanning for bias...'}</div>
            <div style={{ fontSize:13, color:'var(--accent2)', marginBottom:32 }}>{step >= 0 ? STEPS[Math.min(step, STEPS.length-1)] : ''}</div>
            <div style={{ maxWidth:360, margin:'0 auto', display:'flex', flexDirection:'column', gap:8 }}>
              {STEPS.slice(0, step+1).map((s,i) => (
                <div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'8px 14px', background:'var(--bg3)', borderRadius:8, fontSize:12 }}>
                  <span style={{color:'var(--muted)'}}>{s.replace('...','')}</span>
                  <span className="tag tag-red" style={{ fontSize:10 }}>⚠ found</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
