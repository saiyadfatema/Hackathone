export default function StatCard({ label, value, change, changeType = 'neutral', color = 'text' }) {
  const colors = { red:'var(--red)', green:'var(--green)', amber:'var(--amber)', purple:'var(--accent2)', text:'var(--text)' }
  return (
    <div className="card" style={{ padding:22 }}>
      <div style={{ fontSize:11, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'.07em', marginBottom:10 }}>{label}</div>
      <div style={{ fontFamily:'var(--font-heading)', fontSize:34, fontWeight:800, letterSpacing:'-1px', lineHeight:1, color: colors[color] || colors.text }}>{value}</div>
      {change && <div style={{ fontSize:12, color: changeType==='up' ? 'var(--green)' : changeType==='down' ? 'var(--red)' : 'var(--muted)', marginTop:6 }}>{change}</div>}
    </div>
  )
}
