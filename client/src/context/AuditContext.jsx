import { createContext, useContext, useState } from 'react'
const AuditContext = createContext(null)
export function AuditProvider({ children }) {
  const [dataset, setDataset]         = useState(null)
  const [fileName, setFileName]       = useState(null)
  const [auditResult, setAuditResult] = useState(null)
  const [fixResult, setFixResult]     = useState(null)
  const [isAuditing, setIsAuditing]   = useState(false)
  return (
    <AuditContext.Provider value={{ dataset, setDataset, fileName, setFileName, auditResult, setAuditResult, fixResult, setFixResult, isAuditing, setIsAuditing }}>
      {children}
    </AuditContext.Provider>
  )
}
export const useAudit = () => useContext(AuditContext)
