import { useState } from 'react'
import Papa from 'papaparse'
import { useAudit } from '../context/AuditContext'
export function useCSVParser() {
  const { setDataset, setFileName } = useAudit()
  const [parsing, setParsing] = useState(false)
  const parseFile = (file) => {
    setParsing(true)
    Papa.parse(file, { header: true, skipEmptyLines: true,
      complete: (r) => { setDataset(r.data); setFileName(file.name); setParsing(false) }
    })
  }
  const loadSample = async () => {
    const text = await fetch('/sample_dataset.csv').then(r => r.text())
    const result = Papa.parse(text, { header: true, skipEmptyLines: true })
    setDataset(result.data); setFileName('sample_dataset.csv')
  }
  return { parseFile, loadSample, parsing }
}
