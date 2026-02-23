import express from 'express';
import { getAvailableSlots, bookAppointment, rescheduleAppointment } from '../controllers/appointmentController.js';

const router = express.Router();

router.get('/slots', getAvailableSlots);
router.post('/book', bookAppointment);
router.put('/reschedule', rescheduleAppointment);

export default router;