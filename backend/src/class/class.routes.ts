import express from 'express'
import { authenticate } from '../middleware/authenticate.middleware'
import { authorize } from '../middleware/authorizeRole.middleware'
const router = express.Router()

router.get('/getAllClass', authenticate, authorize('teacher'), () => { })
router.post('/addClass', authenticate, authorize('teacher'), () => { })
router.patch('/updateCLass', authenticate, authorize('teacher'), () => { })
router.patch('/deleteClass', authenticate, authorize('teacher'), () => { })

module.exports = router