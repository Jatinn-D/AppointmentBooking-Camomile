import Appointment from '../models/Appointment.js';
import Slot from '../models/Slot.js';

// Get all available slots for the frontend
export const getAvailableSlots = async (req, res) => {
  try {
    const slots = await Slot.find({ isAvailable: true });
    res.status(200).json(slots);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch slots', error: error.message });
  }
};

// Book an appointment
export const bookAppointment = async (req, res) => {
  const { userId, slotId } = req.body;

  try {
    // 1. Double-check if the slot is still available (Prevents double-booking)
    const slot = await Slot.findById(slotId);
    if (!slot || !slot.isAvailable) {
      return res.status(400).json({ message: 'Sorry, this slot was just booked.' });
    }

    // 2. Create the appointment
    const appointment = new Appointment({
      userId,
      slotId,
      status: 'Pending', // Will change to 'Confirmed' after payment gateway integration
    });
    await appointment.save();

    // 3. Mark the slot as unavailable
    slot.isAvailable = false;
    await slot.save();

    res.status(201).json({ message: 'Appointment locked in!', appointment });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const rescheduleAppointment = async (req, res) => {
  const { appointmentId, newSlotId } = req.body;

  try {
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

    // 1. Free up the old slot
    await Slot.findByIdAndUpdate(appointment.slotId, { isAvailable: true });

    // 2. Lock the new slot
    const newSlot = await Slot.findById(newSlotId);
    if (!newSlot || !newSlot.isAvailable) {
      return res.status(400).json({ message: 'New slot is not available' });
    }
    newSlot.isAvailable = false;
    await newSlot.save();

    // 3. Update the appointment
    appointment.slotId = newSlotId;
    await appointment.save();

    res.status(200).json({ message: 'Appointment rescheduled successfully!', appointment });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};