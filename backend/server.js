import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cron from 'node-cron';
import connectDB from './config/db.js';

// Import Routes & Controllers
import appointmentRoutes from './routes/appointmentRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { syncPractoSlots } from './controllers/practoController.js';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/appointments', appointmentRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/auth', authRoutes);

// --- THE AUTOMATION ENGINE ---
// This runs the Practo sync function every 10 minutes automatically
cron.schedule('*/10 * * * *', () => {
  syncPractoSlots();
});

// Run it once immediately when the server starts so you have data
syncPractoSlots();
// -----------------------------

app.get('/', (req, res) => {
  res.send('Hospital API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});