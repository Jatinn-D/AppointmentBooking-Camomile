import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema({
  doctorId: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  isAvailable: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model('Slot', slotSchema);