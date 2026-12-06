import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// In a real production app, you would integrate Twilio or Fast2SMS here.
// For now, we simulate sending an OTP.
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const loginOrSignupWithPhone = async (req, res) => {
  const { phone } = req.body;
  try {
    let user = await User.findOne({ phone });
    
    // If new user, create a temporary profile (Sign Up)
    if (!user) {
      user = new User({ phone, name: 'New Patient' }); // Name will be updated later
      await user.save();
    }

    const otp = generateOTP();
    // TODO: Integrate SMS API here to send the 'otp' to 'user.phone'
    console.log(`📲 SMS SENT: Your OTP for Clinic is ${otp}`);

    res.status(200).json({ message: 'OTP sent successfully', otp }); // Don't send OTP in response in production!
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const verifyOTP = async (req, res) => {
  const { phone, otp } = req.body;
  try {
    // In production, verify the OTP against a Redis cache or DB.
    // Assuming OTP is correct for now:
    const user = await User.findOne({ phone });
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Generate JWT Token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'supersecretkey', { expiresIn: '7d' });

    res.status(200).json({ message: 'Login successful', token, user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


export const googleLogin = async (req, res) => {
  const { token } = req.body;
  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const { name, email, sub: googleId } = ticket.getPayload();

    let user = await User.findOne({ googleId });
    
    if (!user) {
      user = new User({ name, email, googleId, phone: 'Pending' });
      await user.save();
    }

    const jwtToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'supersecretkey', { expiresIn: '7d' });
    
    res.status(200).json({ message: 'Google login successful', token: jwtToken, user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};