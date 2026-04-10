export default function ResumeTable({ rows, showFix = false }) {
  if (!rows?.length) return <div style={{ padding:40, textAlign:'center', color:'var(--muted)' }}>No data analyzed</div>
  return (
    <div style={{ overflowX:'auto' }}>
      <table style={{ width:'100%', borderCollapse:'collapse', borderSpacing:0 }}>
        <thead>
          <tr>
            {['Candidate','Role','AI Score','Decision', showFix && 'Mastermind Fix','Bias Check'].filter(Boolean).map(h =>
              <th key={h} style={{ padding:'16px 20px', textAlign:'left', fontSize:11, fontWeight:700, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'.1em', borderBottom:'1px solid var(--border)', background:'rgba(255,255,255,0.02)' }}>{h}</th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const score     = parseInt(r.ai_score || r.score || 0)
            const scoreColor= score >= 75 ? 'var(--green)' : score >= 55 ? 'var(--amber)' : 'var(--red)'
            const biasFlags = r.biasFlags || []
            const isAccept  = r.decision === 'accept'
            
            return (
              <tr key={i} style={{ borderBottom:'1px solid var(--border)', transition:'background 0.2s' }} 
                  onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                  onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                <td style={{ padding:'16px 20px' }}>
                  <div style={{ fontWeight:700, color:'var(--text)', fontSize:14 }}>{r.name}</div>
                  <div style={{ fontSize:11, color:'var(--accent2)', marginTop:4, opacity:0.8, fontStyle:'italic' }}>
                    ✦ {r.insight || 'Consistent performance profile.'}
                  </div>
                </td>
                <td style={{ padding:'16px 20px' }}>
                  <div style={{ color:'var(--text)', fontSize:13 }}>{r.role}</div>
                  <div style={{ fontSize:11, color:'var(--muted)' }}>{r.experience} experience</div>
                </td>
                <td style={{ padding:'16px 20px' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <div style={{ width:32, height:32, borderRadius:'50%', border:`2px solid ${scoreColor}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:800, color:scoreColor, background:`${scoreColor}10` }}>
                      {score}
                    </div>
                  </div>
                </td>
                <td style={{ padding:'16px 20px' }}>
                  <div style={{ 
                    display:'inline-flex', alignItems:'center', gap:6, padding:'6px 14px', borderRadius:20, 
                    fontSize:11, fontWeight:800, textTransform:'uppercase',
                    background: isAccept ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: isAccept ? 'var(--green)' : 'var(--red)',
                    border: `1px solid ${isAccept ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`,
                    boxShadow: isAccept ? '0 0 10px rgba(16, 185, 129, 0.1)' : 'none'
                  }}>
                    <span style={{ fontSize:14 }}>{isAccept ? '✓' : '✕'}</span>
                    {isAccept ? 'Shortlisted' : 'Rejected'}
                  </div>
                </td>
                {showFix && <td style={{ padding:'16px 20px' }}>
                  <div style={{ 
                    display:'inline-flex', alignItems:'center', gap:6, padding:'6px 14px', borderRadius:20, 
                    fontSize:11, fontWeight:800, textTransform:'uppercase',
                    background: r.fair_decision==='accept' ? 'rgba(168, 85, 247, 0.1)' : 'transparent',
                    color: r.fair_decision==='accept' ? 'var(--purple)' : 'var(--muted)',
                    border: `1px solid ${r.fair_decision==='accept' ? 'var(--purple)' : 'var(--border)'}`
                  }}>
                    {r.fair_decision==='accept' ? '✦ Fixed' : 'Confirmed'}
                  </div>
                </td>}
                <td style={{ padding:'16px 20px' }}>
                  {biasFlags.length > 0
                    ? <div style={{ display:'flex', gap:4 }}>
                        {biasFlags.map(f => <span key={f} className="tag tag-red" style={{ padding:'2px 8px', fontSize:10 }}>⚠ {f}</span>)}
                      </div>
                    : <span style={{ color:'var(--green)', fontSize:11, fontWeight:600 }}>✓ Clean</span>}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
