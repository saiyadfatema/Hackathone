export default function BiasChart({ title, subtitle, data }) {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">{title}</div>
      </div>
      <div className="card-body">
        {subtitle && <div style={{ fontSize:12, color:'var(--muted)', marginBottom:16 }}>{subtitle}</div>}
        {data.map(({ label, value, color = 'green' }) => {
          const colors = { green:'var(--green)', red:'var(--red)', amber:'var(--amber)', purple:'var(--accent2)', blue:'#4ecdc4' }
          const gradients = { green:'linear-gradient(90deg,#00cca3,#00f5c4)', red:'linear-gradient(90deg,#ff6b6b,#ff9a9a)', amber:'linear-gradient(90deg,#ffd93d,#ffe57a)', purple:'linear-gradient(90deg,#6c5ce7,#a29bfe)', blue:'linear-gradient(90deg,#4ecdc4,#7ee8e2)' }
          return (
            <div key={label} style={{ marginBottom:14 }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                <span style={{ fontSize:12 }}>{label}</span>
                <span style={{ fontSize:12, fontWeight:600, color: colors[color] }}>{value}%</span>
              </div>
              <div style={{ height:7, background:'rgba(255,255,255,.05)', borderRadius:4, overflow:'hidden' }}>
                <div style={{ height:'100%', width:`${value}%`, background: gradients[color], borderRadius:4, transition:'width 1.2s cubic-bezier(.4,0,.2,1)' }}/>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
