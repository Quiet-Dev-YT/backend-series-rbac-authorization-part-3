const { Router } = require('express')
const testRoutes = require('./test.routes')
const authRoutes = require('./auth.routes')
const router = Router()

router.use('/test', testRoutes)
router.use('/auth', authRoutes)

module.exports = router