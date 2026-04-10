const router = require('express').Router()
const { runBiasAudit, applyFairnessfix } = require('../controllers/auditController')
router.post('/run', runBiasAudit)
router.post('/fix', applyFairnessfix)
module.exports = router
