const router = require('express').Router()
const { generateReport } = require('../controllers/auditController')
router.post('/generate', generateReport)
module.exports = router
