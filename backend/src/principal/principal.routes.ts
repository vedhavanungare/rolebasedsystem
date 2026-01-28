import express from 'express'
import { authorize } from '../middleware/authorizeRole.middleware'
import { authenticate } from '../middleware/authenticate.middleware'
import { deleteUser, getAllTeachers, registerUser, updateTeacherEmail } from './principal.controller'
const router = express.Router()

router.get('/getAllTeachers', authenticate, authorize('principal'), getAllTeachers)
router.post('/registerTeacher', authenticate, authorize('principal'), registerUser)
router.patch('/updateTeacherEmail', authenticate, authorize('principal'), updateTeacherEmail)
router.patch('/deleteUser', authenticate, authorize('principal'), deleteUser)

export default router