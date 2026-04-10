require('dotenv').config()
const express    = require('express')
const cors       = require('cors')
const path       = require('path')

const auditRoutes  = require('./routes/audit.routes')
const uploadRoutes = require('./routes/upload.routes')
const reportRoutes = require('./routes/report.routes')

const app  = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json({ limit: '10mb' }))

// Routes
app.use('/api/upload', uploadRoutes)
app.use('/api/audit',  auditRoutes)
app.use('/api/report', reportRoutes)

app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'FairLens API running' }))

app.listen(PORT, () => console.log(`✅ FairLens server running on http://localhost:${PORT}`))
