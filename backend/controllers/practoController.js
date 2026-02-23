import axios from 'axios';
import Slot from '../models/Slot.js';

export const syncPractoSlots = async () => {
  try {
    console.log('🔄 Fetching latest slots from Practo API...');
    
    // Replace this URL and headers with the ones the client provides later!
    const practoApiUrl = 'https://api.practo.com/v1/hospital/slots'; 
    const practoApiKey = process.env.PRACTO_API_KEY; // Add this to your .env later

    /* UNCOMMENT THIS WHEN YOU HAVE THE REAL API KEYS
    const response = await axios.get(practoApiUrl, {
      headers: { Authorization: `Bearer ${practoApiKey}` }
    });
    const realPractoData = response.data.slots;
    */

    // --- TEMPORARY MOCK DATA UNTIL CLIENT GIVES API KEYS ---
    const realPractoData = [
      { doctorId: 'dr_sindhu', date: '2026-02-23', time: '10:00 AM', isAvailable: true },
      { doctorId: 'dr_sindhu', date: '2026-02-23', time: '10:30 AM', isAvailable: true }
    ];
    // -------------------------------------------------------

    await Slot.deleteMany({ isAvailable: true }); 
    await Slot.insertMany(realPractoData);

    console.log('✅ Practo slots synced successfully!');
  } catch (error) {
    console.error('❌ Error syncing Practo:', error.message);
  }
};