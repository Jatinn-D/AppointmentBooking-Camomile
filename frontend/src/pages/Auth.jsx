import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, KeyRound, ArrowRight } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
// import API from '../services/api'; // We will uncomment this when testing with the backend

export default function Auth() {
  const [step, setStep] = useState(1); // 1 = Phone, 2 = OTP
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (phone.length < 10) return;
    
    setLoading(true);
    try {
      // API integration (commented out for now so you can test the UI visually)
      // await API.post('/auth/login', { phone });
      
      setTimeout(() => {
        setStep(2);
        setLoading(false);
      }, 800); // Fake delay for UI feel
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp.length < 6) return;

    setLoading(true);
    try {
      // API integration (commented out for UI testing)
      // const { data } = await API.post('/auth/verify', { phone, otp });
      // login(data.user, data.token);
      
      setTimeout(() => {
        // Fake login for UI testing
        login({ name: 'Patient', phone }, 'fake-jwt-token');
        navigate('/book'); // Redirect to booking page!
      }, 800);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-background">
      <div className="w-full max-w-md p-8 bg-white border border-gray-100 shadow-xl rounded-2xl">
        
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-primary">
            Welcome to the Clinic
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            {step === 1 ? 'Enter your mobile number to continue' : `We sent an OTP to ${phone}`}
          </p>
        </div>

        {/* Animated Form Container */}
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.form 
              key="phone-form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSendOtp}
              className="space-y-6"
            >
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <Phone className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full py-3 pl-12 pr-4 transition-all bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-accent focus:ring-2 focus:ring-accent/20"
                  autoFocus
                />
              </div>

              <button
                type="submit"
                disabled={loading || phone.length < 10}
                className="flex items-center justify-center w-full py-3 font-medium text-white transition-all bg-primary rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : 'Get OTP'}
                {!loading && <ArrowRight className="w-4 h-4 ml-2" />}
              </button>

              {/* Minimal Google Button Placeholder */}
              <div className="pt-4 border-t border-gray-100">
                <button
                  type="button"
                  className="flex items-center justify-center w-full py-3 text-sm font-medium text-gray-700 transition-all bg-white border border-gray-200 rounded-xl hover:bg-gray-50"
                >
                  <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5 mr-3" />
                  Continue with Google
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.form
              key="otp-form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleVerifyOtp}
              className="space-y-6"
            >
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <KeyRound className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  maxLength="6"
                  placeholder="6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} // Only allow numbers
                  className="w-full py-3 pl-12 pr-4 tracking-widest transition-all bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-accent focus:ring-2 focus:ring-accent/20"
                  autoFocus
                />
              </div>

              <button
                type="submit"
                disabled={loading || otp.length < 6}
                className="flex items-center justify-center w-full py-3 font-medium text-white transition-all bg-primary rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Verifying...' : 'Verify & Continue'}
                {!loading && <ArrowRight className="w-4 h-4 ml-2" />}
              </button>
              
              <button 
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-sm text-center text-gray-500 hover:text-primary transition-colors"
              >
                Wrong number? Go back
              </button>
            </motion.form>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}