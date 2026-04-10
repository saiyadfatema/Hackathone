import { useState } from 'react'
import { runAudit, applyFix } from '../services/api'
import { useAudit } from '../context/AuditContext'
export function useBiasAudit() {
  const { dataset, setAuditResult, setFixResult, setIsAuditing } = useAudit()
  const [error, setError] = useState(null)
  const audit = async () => {
    if (!dataset) return
    setIsAuditing(true)
    try { const { data } = await runAudit(dataset); setAuditResult(data); return data }
    catch (err) { setError(err.message) }
    finally { setIsAuditing(false) }
  }
  const fix = async (method = 'rescore') => {
    try { const { data } = await applyFix(dataset, method); setFixResult(data); return data }
    catch (err) { setError(err.message) }
  }
  return { audit, fix, error }
}
