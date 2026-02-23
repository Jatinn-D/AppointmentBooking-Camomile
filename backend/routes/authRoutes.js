import express from 'express';
import { loginOrSignupWithPhone, verifyOTP } from '../controllers/authController.js';

const router = express.Router();

router.post('/login', loginOrSignupWithPhone);
router.post('/verify-otp', verifyOTP);

export default router;