const router = require('express').Router()
const { handleUpload } = require('../controllers/uploadController')
const upload = require('../middleware/upload.middleware')
router.post('/', upload.single('file'), handleUpload)
module.exports = router
