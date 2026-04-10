export default function ScoreCard({ score, label = 'Bias Score' }) {
  const isHigh   = score > 40
  const isMedium = score > 15 && score <= 40
  const color    = isHigh ? 'var(--red)' : isMedium ? 'var(--amber)' : 'var(--green)'
  const verdict  = isHigh ? '⚠ HIGH BIAS' : isMedium ? '⚡ MODERATE' : '✓ FAIR'
  const pct      = ((score / 100) * 301).toFixed(0)
  const offset   = (301 - pct).toFixed(0)
  return (
    <div className="card" style={{ padding:24, display:'flex', alignItems:'center', gap:24 }}>
      <div style={{ position:'relative', width:110, height:110, flexShrink:0 }}>
        <svg viewBox="0 0 120 120" width="110" height="110">
          <circle cx="60" cy="60" r="48" fill="none" stroke="rgba(255,255,255,.04)" strokeWidth="14"/>
          <circle cx="60" cy="60" r="48" fill="none" stroke={color} strokeWidth="14"
            strokeDasharray="301" strokeDashoffset={offset}
            strokeLinecap="round" transform="rotate(-90 60 60)"/>
        </svg>
        <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
          <span style={{ fontFamily:'var(--font-heading)', fontSize:20, fontWeight:800, color }}>{score}%</span>
          <span style={{ fontSize:10, color:'var(--muted)' }}>biased</span>
        </div>
      </div>
      <div>
        <div style={{ fontSize:11, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'.07em', marginBottom:6 }}>{label}</div>
        <div style={{ fontFamily:'var(--font-heading)', fontSize:44, fontWeight:800, letterSpacing:'-2px', color, lineHeight:1 }}>{score}%</div>
        <div className={`tag tag-${isHigh?'red':isMedium?'amber':'green'}`} style={{ marginTop:10 }}>{verdict}</div>
      </div>
    </div>
  )
}
