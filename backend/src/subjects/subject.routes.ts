import express from 'express'
import { authenticate } from '../middleware/authenticate.middleware'
import { authorize } from '../middleware/authorizeRole.middleware'
const router = express.Router()

router.get('/getAllSubjects', authenticate, authorize('teacher'), () => { })
router.post('/addSubject', authenticate, authorize('teacher'), () => { })
router.patch('/updateSubject', authenticate, authorize('teacher'), () => { })
router.patch('/deleteSubject', authenticate, authorize('teacher'), () => { })

module.exports = router