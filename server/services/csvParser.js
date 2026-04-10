const Papa = require('papaparse')
const fs   = require('fs')

exports.parseFile = (filePath) => {
  const csv = fs.readFileSync(filePath, 'utf8')
  const { data } = Papa.parse(csv, { header: true, skipEmptyLines: true })
  return data
}

exports.toCSV = (rows) => Papa.unparse(rows)
