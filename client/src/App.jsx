import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuditProvider } from './context/AuditContext'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Upload from './pages/Upload'
import Audit from './pages/Audit'
import Results from './pages/Results'
import Fix from './pages/Fix'
import Compare from './pages/Compare'
import Report from './pages/Report'

export default function App() {
  return (
    <AuditProvider>
      <BrowserRouter>
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar />
          <div style={{ flex: 1, marginLeft: '220px', display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'auto' }}>
            <main style={{ flex: 1, padding: '32px 36px' }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/upload" element={<Upload />} />
                <Route path="/audit" element={<Audit />} />
                <Route path="/results" element={<Results />} />
                <Route path="/fix" element={<Fix />} />
                <Route path="/compare" element={<Compare />} />
                <Route path="/report" element={<Report />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
    </AuditProvider>
  )
}
