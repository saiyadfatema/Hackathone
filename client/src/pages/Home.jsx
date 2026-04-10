import { useNavigate } from 'react-router-dom'
import StatCard from '../components/StatCard'

export default function Home() {
  const navigate = useNavigate()
  return (
    <div className="fade-up" style={{ paddingBottom: 60 }}>
      <div style={{ marginBottom: 48, position: 'relative' }}>
        <div className="float" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(37, 99, 235, 0.08)', border: '1px solid rgba(37, 99, 235, 0.2)', color: 'var(--accent)', fontSize: 13, fontWeight: 700, padding: '8px 20px', borderRadius: 24, marginBottom: 28 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', animation: 'pulse 2s infinite', boxShadow: '0 0 12px var(--accent)' }}/>
          Mastermind Prototype — H2S Hackathon 2026
        </div>
        
        <h1 className="page-title" style={{ fontSize: 'clamp(40px, 8vw, 72px)', lineHeight: 1.05, fontWeight: 900, maxWidth: 800 }}>
          The End of<br/>
          <span style={{ background: 'linear-gradient(135deg, var(--accent2), #ec4899)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent' }}>
            Biased AI Hiring
          </span>
        </h1>
        
        <p className="page-sub" style={{ fontSize: 20, maxWidth: 640, lineHeight: 1.6, marginTop: 24 }}>
          FairLens is the world's first AI auditor that doesn't just find bias—it fixes it. Using Gemini 1.5 Pro, we recover top candidates lost to systemic exclusion.
        </p>

        <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
          <button className="btn btn-primary glow" style={{ padding: '16px 48px', fontSize: 16, borderRadius: 16 }} onClick={() => navigate('/upload')}>
            Launch Prototype Audit →
          </button>
          <button className="btn btn-ghost" style={{ padding: '16px 32px', fontSize: 16, borderRadius: 16 }}>
            Watch Demo Video
          </button>
        </div>
      </div>

      <div className="grid4" style={{ marginBottom: 40, gap: 24 }}>
        <StatCard label="Bias in Standard AI Tools" value="78%" color="red" change="Industry Benchmark" />
        <StatCard label="Involuntary Exclusion" value="1 in 3" color="amber" change="Qualified Minority Applicants" changeType="down" />
        <StatCard label="FairLens Correction Rate" value="94.2%" color="green" change="↑ Precision Optimization" changeType="up" />
        <StatCard label="Annual ROI for HR" value="$1.2M" color="purple" change="In Retained Talent" />
      </div>

      <div className="card" style={{ marginBottom: 40, border: '1px solid var(--accent)', background: 'linear-gradient(to right, #ffffff, #f8fafc)' }}>
        <div className="card-header" style={{ background: 'transparent' }}>
          <div className="card-title" style={{ fontSize: 18 }}>The Mastermind Core Workflow</div>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
            {[
              { icon: '📁', step: 'Ingest', desc: 'Secure CSV/JSON Dataset processing', color: 'blue' },
              { icon: '🔎', step: 'Audit', desc: 'Gemini-powered bias pattern detection', color: 'indigo' },
              { icon: '📉', step: 'Analyze', desc: 'Multidimensional disparity breakdown', color: 'violet' },
              { icon: '✨', step: 'Resolve', desc: 'Dynamic AI-correction & re-scoring', color: 'emerald' },
            ].map(({ icon, step, desc, color }) => (
              <div key={step} style={{ position: 'relative' }}>
                <div style={{ fontSize: 32, marginBottom: 16 }}>{icon}</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 15, fontWeight: 800, marginBottom: 8 }}>{step}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.5 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Removed Gemini Status and Leaderboard */}
    </div>
  )
}
