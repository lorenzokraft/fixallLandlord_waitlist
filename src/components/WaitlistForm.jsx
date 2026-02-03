import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Loader2, Sparkles, X } from 'lucide-react';

const WaitlistForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    location: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch user location on component mount
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        // Using ipapi.co free API 
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        
        // Format: "City, Region, Country (lat, lng)"
        const locationString = `${data.city}, ${data.region}, ${data.country_name} (${data.latitude}, ${data.longitude})`;
        
        setFormData(prev => ({
          ...prev,
          location: locationString
        }));
        
        console.log('Location captured:', locationString);
      } catch (error) {
        console.error('Error fetching location:', error);
        // Set a fallback if location fetch fails
        setFormData(prev => ({
          ...prev,
          location: 'Location unavailable'
        }));
      }
    };

    fetchLocation();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      
      const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfESTFbaYFm6Iw_sNcHMUxlXk41ZxYH-RB2lOEmqxG7J72rQQ/formResponse';

      const formBody = new URLSearchParams({
        'entry.1228524470': formData.name,       
        'entry.1713731403': formData.email,       
        'entry.2056346949': formData.whatsapp,    
        'entry.1782544654': formData.location     
      });

      await fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody
      });

      setIsLoading(false);
      setIsSubmitted(true);
      
      console.log('Form submitted:', formData);
    } catch (error) {
      console.error('Error submitting form:', error);
      setIsLoading(false);
      setIsSubmitted(true); 
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const closeModal = () => {
    setIsSubmitted(false);
    setFormData(prev => ({ 
      name: '', 
      email: '', 
      whatsapp: '',
      location: prev.location 
    }));
  };

  return (
    <>
      {/* Success Modal */}
      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 md:p-12 max-w-md w-full relative border border-emerald-500/20 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Success icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="text-center mb-6"
              >
                <div className="relative inline-block">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full blur-xl opacity-50"
                  ></motion.div>
                  <CheckCircle2 className="w-20 h-20 text-emerald-400 mx-auto relative" />
                </div>
              </motion.div>

              {/* Thank you message */}
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center">
                Thank You! 🎉
              </h3>
              <p className="text-gray-300 text-lg mb-6 text-center leading-relaxed">
                You will be contacted as soon as we launch.
              </p>
              <p className="text-gray-400 text-sm text-center">
                We'll reach out to you via WhatsApp with your early access details.
              </p>

              {/* Close button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={closeModal}
                className="mt-8 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-6 rounded-xl transition-colors"
              >
                Got it!
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      onSubmit={handleSubmit}
      className="space-y-4 w-full max-w-2xl mx-auto"
    >
      {/* Full Name and Phone in a row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <motion.input
            whileFocus={{ scale: 1.01 }}
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3.5 rounded-xl bg-black border border-gray-800 focus:border-emerald-500 outline-none transition-all duration-200 text-white placeholder-gray-500"
            placeholder="Full Name"
          />
        </div>

        <div>
          <motion.input
            whileFocus={{ scale: 1.01 }}
            type="tel"
            id="whatsapp"
            name="whatsapp"
            required
            value={formData.whatsapp}
            onChange={handleChange}
            className="w-full px-4 py-3.5 rounded-xl bg-black border border-gray-800 focus:border-emerald-500 outline-none transition-all duration-200 text-white placeholder-gray-500"
            placeholder="+234 800 000 0000"
          />
        </div>
      </div>

      {/* Email on its own row */}
      <div>
        <motion.input
          whileFocus={{ scale: 1.01 }}
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-3.5 rounded-xl bg-black border border-gray-800 focus:border-emerald-500 outline-none transition-all duration-200 text-white placeholder-gray-500"
          placeholder="Email Address"
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(16, 185, 129, 0.4)" }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={isLoading}
        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-6 rounded-xl shadow-2xl transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Joining...</span>
          </>
        ) : (
          <>
            <span>Get Early Access</span>
            <Send className="w-5 h-5" />
          </>
        )}
      </motion.button>
    </motion.form>
    </>
  );
};

export default WaitlistForm;
