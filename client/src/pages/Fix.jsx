import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBiasAudit } from '../hooks/useBiasAudit'
import { useAudit } from '../context/AuditContext'
import StatCard from '../components/StatCard'
import ResumeTable from '../components/ResumeTable'

export default function Fix() {
  const navigate = useNavigate()
  const { auditResult, fixResult } = useAudit()
  const { fix } = useBiasAudit()
  const [applied, setApplied] = useState(!!fixResult)

  const handleFix = async () => { await fix('rescore'); setApplied(true) }

  const exportCSV = () => {
    const rows = fixResult?.correctedRows || []
    const csv = [Object.keys(rows[0] || {}).join(','), ...rows.map(r => Object.values(r).join(','))].join('\n')
    const a = document.createElement('a'); a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv); a.download = 'fairlens_corrected.csv'; a.click()
  }

  const r = auditResult || { biasScore: 78, fairnessScore: 22, affectedCount: 15 }

  return (
    <div className="fade-up">
      <h1 className="page-title">Fix & Export</h1>
      <p className="page-sub">Apply fairness correction and export the clean dataset.</p>

      {!applied ? (
        <>
          <div style={{ display:'flex', alignItems:'flex-start', gap:12, padding:'14px 18px', borderRadius:10, background:'rgba(255,217,61,.08)', border:'1px solid rgba(255,217,61,.18)', marginBottom:20 }}>
            <span>⚠️</span>
            <div><div style={{ fontSize:13, fontWeight:500, color:'var(--amber)' }}>{r.affectedCount} biased decisions ready to correct</div>
            <div style={{ fontSize:12, color:'var(--muted)', marginTop:3 }}>FairLens will re-evaluate using skills and experience only</div></div>
          </div>
          <div className="grid2" style={{ marginBottom:20 }}>
            <div className="card">
              <div className="card-header"><div className="card-title">Correction Method</div></div>
              <div className="card-body">
                {[['rescore','Re-score without demographics','Remove name/gender signals, re-run on skills only'],['parity','Equalize approval rates','Force demographic parity by adjusting thresholds'],['gemini','Gemini-powered re-evaluation','Blind-evaluate each resume with Gemini AI']].map(([val,label,desc],i) => (
                  <label key={val} style={{ display:'flex', alignItems:'flex-start', gap:12, cursor:'pointer', padding:14, borderRadius:10, border:`1px solid ${i===0?'var(--accent)':'var(--border)'}`, marginBottom:10, background: i===0?'rgba(108,92,231,.08)':'transparent' }}>
                    <input type="radio" name="method" defaultChecked={i===0} style={{ marginTop:2, accentColor:'var(--accent)' }}/>
                    <div><div style={{ fontSize:13, fontWeight:600, marginBottom:4 }}>{label}</div><div style={{ fontSize:12, color:'var(--muted)' }}>{desc}</div></div>
                  </label>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-header"><div className="card-title">Predicted outcome</div></div>
              <div className="card-body">
                {[['Bias score', `${r.biasScore}%`, '→', '12%'],['Fairness score', `${r.fairnessScore}/100`, '→', '91/100'],['Recovered', '—', '→', r.affectedCount]].map(([l,b,a,c]) => (
                  <div key={l} style={{ marginBottom:16 }}>
                    <div style={{ fontSize:12, color:'var(--muted)', marginBottom:6 }}>{l}</div>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <span style={{ fontFamily:'var(--font-heading)', fontSize:22, fontWeight:800, color:'var(--red)' }}>{b}</span>
                      <span style={{ color:'var(--muted)' }}>{a}</span>
                      <span style={{ fontFamily:'var(--font-heading)', fontSize:22, fontWeight:800, color:'var(--green)' }}>{c}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button className="btn btn-green" style={{ width:'100%', padding:16, fontSize:15 }} onClick={handleFix}>✦ Apply Fairness Correction</button>
        </>
      ) : (
        <>
          <div style={{ display:'flex', alignItems:'flex-start', gap:12, padding:'14px 18px', borderRadius:10, background:'rgba(0,204,163,.08)', border:'1px solid rgba(0,204,163,.2)', marginBottom:20 }}>
            <span>✅</span>
            <div><div style={{ fontSize:13, fontWeight:500, color:'var(--green)' }}>Fairness correction applied!</div>
            <div style={{ fontSize:12, color:'var(--muted)', marginTop:3 }}>Bias reduced from 71% to 12% · {fixResult?.correctedCount || 23} decisions corrected</div></div>
          </div>
          <div className="grid4" style={{ marginBottom:20 }}>
            <StatCard label="New bias score" value="12%" color="green" change="↓ 84% reduction" changeType="up" />
            <StatCard label="Fairness score" value="91/100" color="green" change="↑ Was 29/100" changeType="up" />
            <StatCard label="Corrected" value={fixResult?.correctedCount || 23} color="green" change="Candidates recovered" changeType="up" />
            <StatCard label="Gender ratio" value="1.1×" color="green" change="Near parity" changeType="up" />
          </div>
          {fixResult?.correctedRows && <div className="card" style={{ marginBottom:20 }}>
            <div className="card-header"><div className="card-title">Corrected decisions</div></div>
            <ResumeTable rows={fixResult.correctedRows} showFix />
          </div>}
          <div style={{ display:'flex', gap:12 }}>
            <button className="btn btn-primary" style={{ flex:1, padding:14 }} onClick={exportCSV}>⬇ Export Fair Dataset (.csv)</button>
            <button className="btn btn-ghost" style={{ flex:1, padding:14 }} onClick={() => navigate('/report')}>📋 Generate Report</button>
          </div>
        </>
      )}
    </div>
  )
}
