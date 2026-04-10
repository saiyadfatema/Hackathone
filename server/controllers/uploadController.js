const Papa = require('papaparse')
const fs   = require('fs')

exports.handleUpload = (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' })
    const csv  = fs.readFileSync(req.file.path, 'utf8')
    const { data } = Papa.parse(csv, { header: true, skipEmptyLines: true })
    fs.unlinkSync(req.file.path) // clean up temp file
    res.json({ success: true, rows: data, count: data.length, fileName: req.file.originalname })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
