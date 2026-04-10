import { NavLink } from 'react-router-dom'
import { useAudit } from '../context/AuditContext'

const NAV = [
  { to: '/', icon: '🏠', label: 'Home' },
  { to: '/upload', icon: '📂', label: 'Upload Dataset' },
  { to: '/audit', icon: '🔍', label: 'Bias Audit' },
  { to: '/results', icon: '📊', label: 'Results' },
  { to: '/fix', icon: '✦', label: 'Fix & Export' },
  { to: '/compare', icon: '⚖️', label: 'Compare' },
  { to: '/report', icon: '📋', label: 'Report' },
]

export default function Sidebar() {
  const { auditResult, fixResult } = useAudit()
  return (
    <aside className="glass" style={{ position: 'fixed', left: 16, top: 16, bottom: 16, width: 240, borderRadius: 24, display: 'flex', flexDirection: 'column', zIndex: 100, boxShadow: '0 8px 32px rgba(15, 23, 42, 0.08)' }}>
      <div style={{ padding: '32px 28px 24px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 24, fontWeight: 800, letterSpacing: '-1px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 32, height: 32, background: 'var(--accent)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: 14 }}>👁️‍🗨️</div>
          Fair<span style={{ color: 'var(--accent2)' }}>Lens</span>
        </div>
        <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.15em', textTransform: 'uppercase', marginTop: 6, fontWeight: 700 }}>Bias Auditor v1.0</div>
      </div>

      <nav style={{ padding: '20px 16px', flex: 1 }}>
        <div style={{ fontSize: 11, color: '#94a3b8', letterSpacing: '.1em', textTransform: 'uppercase', padding: '0 12px', marginBottom: 12, fontWeight: 700 }}>Main Engine</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {NAV.map(({ to, icon, label }) => (
            <NavLink key={to} to={to} end={to === '/'} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 14,
              fontSize: 14, fontWeight: isActive ? 600 : 500, textDecoration: 'none',
              color: isActive ? 'var(--accent)' : 'var(--muted)',
              background: isActive ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
              transition: 'all 0.2s ease',
            })}>
              <span style={{ fontSize: 18, width: 24, textAlign: 'center' }}>{icon}</span>
              <span>{label}</span>
              {to === '/audit' && auditResult && <span style={{ marginLeft: 'auto', fontSize: 10, background: 'var(--green)', color: 'white', padding: '2px 8px', borderRadius: 10, fontWeight: 700, boxShadow: '0 2px 6px rgba(5,150,105,0.2)' }}>✓</span>}
              {to === '/fix' && fixResult && <span style={{ marginLeft: 'auto', fontSize: 10, background: 'var(--green)', color: 'white', padding: '2px 8px', borderRadius: 10, fontWeight: 700, boxShadow: '0 2px 6px rgba(5,150,105,0.2)' }}>✓</span>}
            </NavLink>
          ))}
        </div>
      </nav>

      <div style={{ padding: 20, borderTop: '1px solid var(--border)' }}>
        <div style={{ background: 'rgba(79, 70, 229, 0.05)', border: '1px solid rgba(79, 70, 229, 0.1)', borderRadius: 16, padding: 16 }}>
          <div style={{ fontSize: 10, color: 'var(--accent2)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 8, fontWeight: 800 }}>Hackathon Entry</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Code With AI</div>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4, lineHeight: 1.4 }}>Hack2Skill 2026<br /></div>
        </div>
      </div>
    </aside>
  )
}
