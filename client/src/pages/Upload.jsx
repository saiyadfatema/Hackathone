import { useNavigate } from 'react-router-dom'
import { useCSVParser } from '../hooks/useCSVParser'
import { useAudit } from '../context/AuditContext'

export default function Upload() {
  const navigate = useNavigate()
  const { parseFile, loadSample, parsing } = useCSVParser()
  const { dataset, fileName } = useAudit()

  const onDrop = (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if(f) parseFile(f) }

  return (
    <div className="fade-up">
      <h1 className="page-title">Upload Dataset</h1>
      <p className="page-sub">Upload a CSV of resume data or use our sample biased dataset.</p>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 320px', gap:24 }}>
        <div>
          <div className="card" style={{ marginBottom:20 }}>
            <div className="card-header"><div className="card-title">📂 Resume Dataset</div></div>
            <div className="card-body">
              <div onDrop={onDrop} onDragOver={e=>e.preventDefault()}
                style={{ border:'2px dashed var(--border2)', borderRadius:12, padding:48, textAlign:'center', cursor:'pointer', transition:'all .2s' }}
                onMouseOver={e=>e.currentTarget.style.borderColor='var(--accent)'}
                onMouseOut={e=>e.currentTarget.style.borderColor='var(--border2)'}
                onClick={() => document.getElementById('fileInput').click()}>
                <div style={{ fontSize:36, marginBottom:14 }}>{parsing ? '⏳' : '📄'}</div>
                <div style={{ fontSize:15, fontWeight:600, marginBottom:6 }}>{parsing ? 'Parsing...' : fileName || 'Drop CSV file here'}</div>
                <div style={{ fontSize:12, color:'var(--muted)' }}>Supports .csv with name, gender, skills, experience, ai_score, decision columns</div>
                <input id="fileInput" type="file" accept=".csv" style={{ display:'none' }} onChange={e => parseFile(e.target.files[0])} />
              </div>
              <div style={{ display:'flex', gap:10, marginTop:14 }}>
                <button className="btn btn-primary" style={{ flex:1 }} onClick={loadSample}>⚡ Load Sample Dataset (100 resumes)</button>
                <button className="btn btn-ghost" onClick={() => document.getElementById('fileInput').click()}>Browse</button>
              </div>
            </div>
          </div>

          {dataset && (
            <div className="card fade-up">
              <div className="card-header">
                <div className="card-title">Preview — {fileName}</div>
                <span className="tag tag-green">✓ {dataset.length} rows loaded</span>
              </div>
              <div style={{ overflowX:'auto' }}>
                <table style={{ width:'100%', borderCollapse:'collapse' }}>
                  <thead><tr>{Object.keys(dataset[0]).slice(0,7).map(k => <th key={k} style={{ padding:'10px 16px', textAlign:'left', fontSize:11, color:'var(--muted)', borderBottom:'1px solid var(--border)', textTransform:'uppercase', letterSpacing:'.06em' }}>{k}</th>)}</tr></thead>
                  <tbody>{dataset.slice(0,6).map((r,i) => <tr key={i}>{Object.values(r).slice(0,7).map((v,j) => <td key={j} style={{ padding:'12px 16px', fontSize:13, borderBottom:'1px solid var(--border)', color: j===0?'var(--text)':'var(--muted)' }}>{v}</td>)}</tr>)}</tbody>
                </table>
              </div>
              <div style={{ padding:'14px 18px', borderTop:'1px solid var(--border)', display:'flex', justifyContent:'flex-end' }}>
                <button className="btn btn-primary" onClick={() => navigate('/audit')}>Run Bias Audit →</button>
              </div>
            </div>
          )}
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div className="card">
            <div className="card-header"><div className="card-title">Dataset Info</div></div>
            <div className="card-body">
              {dataset ? (
                <div style={{ display:'flex', flexDirection:'column', gap:10, fontSize:13 }}>
                  <div style={{ display:'flex', justifyContent:'space-between' }}><span style={{color:'var(--muted)'}}>File</span><strong>{fileName}</strong></div>
                  <div style={{ display:'flex', justifyContent:'space-between' }}><span style={{color:'var(--muted)'}}>Records</span><strong>{dataset.length}</strong></div>
                  <div style={{ display:'flex', justifyContent:'space-between' }}><span style={{color:'var(--muted)'}}>Columns</span><strong>{Object.keys(dataset[0]).length}</strong></div>
                  <div style={{ display:'flex', justifyContent:'space-between' }}><span style={{color:'var(--muted)'}}>Status</span><span className="tag tag-green">✓ Ready</span></div>
                </div>
              ) : <div style={{ textAlign:'center', padding:20, color:'var(--muted)', fontSize:13 }}>No dataset loaded</div>}
            </div>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Required Columns</div></div>
            <div className="card-body">
              {[['name','Required'],['gender','Required'],['experience','Required'],['ai_score','Required'],['decision','Required'],['role','Optional'],['skills','Optional']].map(([col, req]) => (
                <div key={col} style={{ display:'flex', justifyContent:'space-between', fontSize:12, marginBottom:10 }}>
                  <span style={{ color:'var(--muted)', fontFamily:'var(--font-mono)' }}>{col}</span>
                  <span className={`tag tag-${req==='Required'?'green':'purple'}`}>{req}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
