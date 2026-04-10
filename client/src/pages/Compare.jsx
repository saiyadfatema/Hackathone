import BiasChart from '../components/BiasChart'
export default function Compare() {
  return (
    <div className="fade-up">
      <h1 className="page-title">Before vs After</h1>
      <p className="page-sub">Side-by-side comparison of biased vs corrected results.</p>
      <div className="grid2">
        <div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
            <h3 style={{ fontFamily:'var(--font-heading)', fontSize:16 }}>⚠ Before — Biased AI</h3>
            <span className="tag tag-red">71% bias</span>
          </div>
          <BiasChart title="Gender shortlist rates" data={[{label:'Male',value:72,color:'green'},{label:'Female',value:28,color:'red'},{label:'Non-binary',value:18,color:'amber'}]} />
          <div style={{ marginTop:12, padding:16, background:'var(--bg3)', borderRadius:10, border:'1px solid rgba(255,107,107,.15)' }}>
            <div style={{ fontSize:12, color:'var(--muted)', marginBottom:4 }}>Fairness Score</div>
            <div style={{ fontFamily:'var(--font-heading)', fontSize:32, fontWeight:800, color:'var(--red)' }}>29/100</div>
          </div>
        </div>
        <div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
            <h3 style={{ fontFamily:'var(--font-heading)', fontSize:16 }}>✓ After — FairLens Corrected</h3>
            <span className="tag tag-green">12% bias</span>
          </div>
          <BiasChart title="Gender shortlist rates" data={[{label:'Male',value:61,color:'green'},{label:'Female',value:58,color:'green'},{label:'Non-binary',value:54,color:'green'}]} />
          <div style={{ marginTop:12, padding:16, background:'var(--bg3)', borderRadius:10, border:'1px solid rgba(0,204,163,.15)' }}>
            <div style={{ fontSize:12, color:'var(--muted)', marginBottom:4 }}>Fairness Score</div>
            <div style={{ fontFamily:'var(--font-heading)', fontSize:32, fontWeight:800, color:'var(--green)' }}>91/100</div>
          </div>
        </div>
      </div>
    </div>
  )
}
