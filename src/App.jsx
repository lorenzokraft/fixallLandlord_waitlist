import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Building2, TrendingUp, Shield, Sparkles, Home, Wrench, DollarSign, Clock, Users, BarChart3, CheckCircle, Zap, Bell, FileText, Calendar, ArrowRight, Play, MessageSquare, CreditCard, LineChart, Key, MapPin, UserX, Wifi, Lock, Smartphone } from 'lucide-react';
import { useState, useRef } from 'react';
import WaitlistForm from './components/WaitlistForm';

function App() {
  const [activeStep, setActiveStep] = useState(0);
  const [expandedProperty, setExpandedProperty] = useState(3); // Default to property 3
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const properties = [
    { id: 1, image: "/images/1.png", name: "Modern Apartment", location: "Lekki, Lagos", price: "₦3.5M/year", beds: 3, baths: 2, sqft: "1,200", isDefault: false },
    { id: 2, image: "/images/2.png", name: "Family House", location: "Ikeja, Lagos", price: "₦2.8M/year", beds: 4, baths: 3, sqft: "1,800", isDefault: false },
    { id: 3, image: "/images/1.png", name: "Luxury Villa", location: "Victoria Island", price: "₦8.5M/year", beds: 5, baths: 4, sqft: "3,200", isDefault: true },
    { id: 4, image: "/images/2.png", name: "Penthouse Suite", location: "Ikoyi, Lagos", price: "₦6.2M/year", beds: 3, baths: 3, sqft: "2,100", isDefault: false },
    { id: 5, image: "/images/1.png", name: "Cozy Bungalow", location: "Ajah, Lagos", price: "₦1.9M/year", beds: 2, baths: 2, sqft: "950", isDefault: false },
    { id: 6, image: "/images/2.png", name: "Executive Duplex", location: "Banana Island", price: "₦12M/year", beds: 6, baths: 5, sqft: "4,500", isDefault: false },
  ];

  const howItWorksSteps = [
    {
      step: 1,
      title: "Add Your Properties",
      description: "Import your property portfolio in minutes. Add tenant details, lease terms, and payment schedules.",
      icon: <Home className="w-8 h-8" />,
      color: "from-blue-500 to-indigo-600",
      visual: "🏠"
    },
    {
      step: 2,
      title: "Automate Collections",
      description: "Set up automatic rent reminders via WhatsApp. Tenants pay online, and you get instant notifications.",
      icon: <CreditCard className="w-8 h-8" />,
      color: "from-green-500 to-emerald-600",
      visual: "💳"
    },
    {
      step: 3,
      title: "Track Everything",
      description: "Monitor payments, maintenance requests, and expenses in real-time from your dashboard.",
      icon: <LineChart className="w-8 h-8" />,
      color: "from-purple-500 to-pink-600",
      visual: "📊"
    },
    {
      step: 4,
      title: "Grow Your Portfolio",
      description: "Use insights and analytics to make data-driven decisions and scale your property business.",
      icon: <TrendingUp className="w-8 h-8" />,
      color: "from-orange-500 to-red-600",
      visual: "📈"
    }
  ];

  const features = [
    {
      icon: <DollarSign className="w-7 h-7" />,
      title: "Automated Rent Collection",
      description: "Set it and forget it. Automatic reminders, payment tracking, and late fee calculations.",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: <Wrench className="w-7 h-7" />,
      title: "Maintenance Requests",
      description: "Tenants submit requests via WhatsApp. Track, assign, and resolve issues in real-time.",
      color: "from-orange-500 to-red-600"
    },
    {
      icon: <Home className="w-7 h-7" />,
      title: "Property Portfolio",
      description: "Manage multiple properties, track occupancy, and monitor performance from one dashboard.",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: <FileText className="w-7 h-7" />,
      title: "Digital Lease Management",
      description: "Store leases, generate contracts, and track renewals automatically.",
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: <BarChart3 className="w-7 h-7" />,
      title: "Financial Analytics",
      description: "Real-time insights on income, expenses, and ROI across all your properties.",
      color: "from-cyan-500 to-blue-600"
    },
    {
      icon: <Bell className="w-7 h-7" />,
      title: "WhatsApp Integration",
      description: "Communicate with tenants where they are. Automated notifications and updates.",
      color: "from-teal-500 to-green-600"
    }
  ];

  const stats = [
    { value: "10x", label: "Faster Rent Collection" },
    { value: "50%", label: "Less Time on Admin" },
    { value: "100%", label: "Payment Visibility" }
  ];

  const painPoints = [
    "Chasing tenants for rent payments every month?",
    "Drowning in maintenance requests and paperwork?",
    "Losing track of multiple properties and expenses?",
    "Missing rent due dates and renewal deadlines?"
  ];

  return (
    <div className="min-h-screen bg-black overflow-hidden">
      {/* Animated background with grid */}
      <div className="fixed inset-0 -z-10 bg-black">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"
        ></motion.div>
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
        ></motion.div>
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        ></motion.div>
      </div>
      
      <div className="relative">
        {/* Navigation */}
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="bg-black/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50"
        >
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3"
              >
                <img 
                  src="/images/FIXALL LANDLORD.png" 
                  alt="FixAll Landlord Logo" 
                  className="h-12 md:h-16 w-auto"
                />
              </motion.div>
              <div className="flex items-center gap-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="hidden md:flex items-center gap-2 text-sm text-blue-300"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Sparkles className="w-4 h-4" />
                  </motion.div>
                  <span>Launching Q2 2026</span>
                </motion.div>
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(2, 6, 43, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    document.getElementById('waitlist-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-white px-6 py-2 rounded-lg font-medium text-sm shadow-lg transition-all"
                  style={{ backgroundColor: '#02062b' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#030a4f'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#02062b'}
                >
                  Join Waitlist
                </motion.button>
              </div>
            </div>
          </div>
        </motion.nav>

        <main className="container mx-auto px-6">
          
          <div className="py-8 md:py-12 max-w-7xl mx-auto relative min-h-[85vh] flex items-center" ref={heroRef}>
          
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <motion.div
                  key={`arc-${i}`}
                  className="absolute rounded-full"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    delay: i * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{
                    width: `${300 + i * 150}px`,
                    height: `${300 + i * 150}px`,
                    border: '1.5px solid rgba(59, 130, 246, 0.4)',
                    clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)',
                    boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)',
                  }}
                />
              ))}
            </div>
            <div className="w-full relative z-10">
             
              <div className="text-center mb-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center gap-2 backdrop-blur-sm px-4 py-2 rounded-full border mb-4"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderColor: '#ffffff'
                  }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Zap className="w-4 h-4 text-white" />
                  </motion.div>
                  <span className="text-sm font-medium text-white">
                    Autonomous Real Estate Revolution
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="text-3xl md:text-5xl lg:text-6xl mb-4 leading-[1.1] px-4"
                >
                  <span className="text-white font-light">Your Home</span>
                  <br />
                  <span className="text-white font-bold">
                    Without Middlemen
                  </span>
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="mb-6 px-4"
                >
                  {/* <p className="text-sm md:text-lg text-gray-400 mb-2 leading-relaxed max-w-2xl mx-auto">
                    Search in plain language, view with NFC access, pay online. No agents. No fees.
                  </p> */}
                  <p className="text-sm md:text-lg text-white font-medium mb-6 max-w-2xl mx-auto">
                    Technology designed to simplify how you manage and rent your home.
                  </p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex flex-col items-center gap-3 px-4"
                  >
                    <p className="text-gray-500 text-xs md:text-sm">
                      Be among the first 5000 landlords to get early access
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(2, 6, 43, 0.4)" }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        document.getElementById('waitlist-form')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="group text-white px-8 md:px-10 py-3 md:py-4 rounded-xl font-bold text-base md:text-lg shadow-2xl flex items-center justify-center gap-2 md:gap-3 relative overflow-hidden transition-all"
                      style={{ backgroundColor: '#02062b' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#030a4f'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#02062b'}
                    >
                      <span className="relative z-10">Get Early Access</span>
                      <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                    </motion.button>
                  </motion.div>
                </motion.div>
              </div>

           
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="relative h-[350px] md:h-[450px] max-w-6xl mx-auto overflow-visible"
              >
                
                <AnimatePresence>
                  {expandedProperty && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/10 rounded-[3rem] md:rounded-[4rem] z-10 pointer-events-none"
                    />
                  )}
                </AnimatePresence>
              
                <div className="absolute inset-0 flex items-center justify-center">
                  <div 
                    className="relative w-full h-full rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl"
                    style={{
                      background: '#f5f5f5',
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='1200' height='800' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='%23e0e0e0' stroke-width='0.5'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='1200' height='800' fill='%23f5f5f5'/%3E%3Crect width='1200' height='800' fill='url(%23grid)'/%3E%3C!-- Main Roads --%3E%3Cpath d='M 0 300 Q 200 280 400 300 T 800 300 L 1200 300' stroke='%23ffffff' stroke-width='8' fill='none' opacity='0.9'/%3E%3Cpath d='M 0 300 Q 200 280 400 300 T 800 300 L 1200 300' stroke='%23e8e8e8' stroke-width='6' fill='none'/%3E%3Cpath d='M 300 0 L 320 800' stroke='%23ffffff' stroke-width='8' fill='none' opacity='0.9'/%3E%3Cpath d='M 300 0 L 320 800' stroke='%23e8e8e8' stroke-width='6' fill='none'/%3E%3Cpath d='M 700 0 L 720 800' stroke='%23ffffff' stroke-width='7' fill='none' opacity='0.9'/%3E%3Cpath d='M 700 0 L 720 800' stroke='%23e8e8e8' stroke-width='5' fill='none'/%3E%3Cpath d='M 0 500 L 1200 520' stroke='%23ffffff' stroke-width='7' fill='none' opacity='0.9'/%3E%3Cpath d='M 0 500 L 1200 520' stroke='%23e8e8e8' stroke-width='5' fill='none'/%3E%3C!-- Secondary Streets --%3E%3Cpath d='M 0 150 L 1200 150' stroke='%23ececec' stroke-width='3' fill='none' opacity='0.7'/%3E%3Cpath d='M 0 450 L 1200 450' stroke='%23ececec' stroke-width='3' fill='none' opacity='0.7'/%3E%3Cpath d='M 0 650 L 1200 650' stroke='%23ececec' stroke-width='3' fill='none' opacity='0.7'/%3E%3Cpath d='M 150 0 L 150 800' stroke='%23ececec' stroke-width='3' fill='none' opacity='0.7'/%3E%3Cpath d='M 500 0 L 500 800' stroke='%23ececec' stroke-width='3' fill='none' opacity='0.7'/%3E%3Cpath d='M 900 0 L 900 800' stroke='%23ececec' stroke-width='3' fill='none' opacity='0.7'/%3E%3C!-- Parks --%3E%3Crect x='120' y='120' width='140' height='100' fill='%23e8f5e9' opacity='0.6'/%3E%3Crect x='750' y='350' width='160' height='120' fill='%23e8f5e9' opacity='0.6'/%3E%3Ccircle cx='550' cy='180' r='60' fill='%23e8f5e9' opacity='0.6'/%3E%3C!-- Water --%3E%3Cpath d='M 0 600 Q 300 580 600 600 T 1200 600 L 1200 800 L 0 800 Z' fill='%23e3f2fd' opacity='0.5'/%3E%3C!-- Labels --%3E%3Ctext x='180' y='180' font-size='11' fill='%23999999' font-family='Arial' opacity='0.7'%3ELekki%3C/text%3E%3Ctext x='350' y='350' font-size='11' fill='%23999999' font-family='Arial' opacity='0.7'%3EVictoria Island%3C/text%3E%3Ctext x='750' y='280' font-size='11' fill='%23999999' font-family='Arial' opacity='0.7'%3EIkoyi%3C/text%3E%3Ctext x='520' y='480' font-size='11' fill='%23999999' font-family='Arial' opacity='0.7'%3EIkeja%3C/text%3E%3Ctext x='200' y='250' font-size='10' fill='%23aaaaaa' font-family='Arial' opacity='0.6'%3EYaba%3C/text%3E%3Ctext x='820' y='420' font-size='10' fill='%23aaaaaa' font-family='Arial' opacity='0.6'%3EAjah%3C/text%3E%3C/svg%3E")`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                  </div>
                </div>

              
                {properties.map((property, index) => {
                  const positions = [
                    { x: '15%', y: '40%' },
                    { x: '30%', y: '25%' },
                    { x: '50%', y: '50%' },
                    { x: '70%', y: '30%' },
                    { x: '80%', y: '55%' },
                    { x: '40%', y: '70%' },
                  ];

                  const pos = positions[index];
                  const isExpanded = expandedProperty === property.id;

                  return (
                    <motion.div
                      key={property.id}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                      className="absolute"
                      style={{
                        left: pos.x,
                        top: pos.y,
                        transform: 'translate(-50%, -50%)',
                        zIndex: isExpanded ? 50 : 20,
                      }}
                      onMouseEnter={() => setExpandedProperty(property.id)}
                      onMouseLeave={() => setExpandedProperty(3)}
                    >
                      <AnimatePresence mode="wait">
                        {isExpanded ? (
                          <motion.div
                            key="card"
                            initial={{ scale: 0, y: 20 }}
                            animate={{ scale: 1, y: -20 }}
                            exit={{ scale: 0, y: 20 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className="relative"
                          >
                           
                            <div className="w-[280px] md:w-[340px] bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden cursor-pointer">
                           
                              <div className="relative h-36 md:h-44 bg-gray-200 overflow-hidden">
                                <img 
                                  src={property.image} 
                                  alt={property.name}
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute top-2 right-2 md:top-3 md:right-3 text-white text-[10px] md:text-xs font-bold px-2 md:px-3 py-1 rounded-full shadow-lg" style={{ backgroundColor: '#02062b' }}>
                                  New
                                </div>
                              </div>
                              
                             
                              <div className="p-3 md:p-4">
                                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1 leading-tight">{property.name}</h3>
                                <div className="flex items-center gap-1 text-gray-600 text-xs md:text-sm mb-2 md:mb-3">
                                  <MapPin className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                                  <span className="truncate">{property.location}</span>
                                </div>
                                
                              
                                <div className="flex items-center gap-2 md:gap-3 text-[10px] md:text-xs text-gray-600 mb-3 md:mb-4">
                                  <div className="flex items-center gap-1">
                                    <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                    </svg>
                                    <span>{property.sqft} sq.ft.</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                    </svg>
                                    <span>{property.beds} bed</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                                    </svg>
                                    <span>{property.baths} bath</span>
                                  </div>
                                </div>
                                
                               
                                <div className="flex items-center justify-between gap-2">
                                  <div>
                                    <div className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">{property.price}</div>
                                  </div>
                                  <button 
                                    onClick={() => {
                                      document.getElementById('waitlist-form')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className="text-white px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-semibold transition-all whitespace-nowrap shadow-md hover:shadow-lg"
                                    style={{ backgroundColor: '#02062b' }}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#030a4f'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#02062b'}
                                  >
                                    View Details
                                  </button>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="marker"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className="relative cursor-pointer"
                          >
                            
                            <motion.div
                              animate={{ y: [0, -5, 0] }}
                              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                              className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white shadow-xl border-4 overflow-hidden"
                              style={{ borderColor: '#02062b' }}
                            >
                              <img 
                                src={property.image} 
                                alt={property.name}
                                className="w-full h-full object-cover"
                              />
                            </motion.div>
                            
                            
                            <motion.div
                              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="absolute inset-0 rounded-full"
                              style={{ backgroundColor: '#02062b' }}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>

          {/* About FixAll Landlord Section */}
          <div className="py-12 md:py-32 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                What is FixAll Landlord?
              </h2>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                FixAll Landlord is an autonomous property management platform that eliminates the need for agents, caretakers and middlemen. 
                As Landlord, Our technology enables you to manage your properties seamlessly. 
                We're revolutionizing the way Landlords rent and manage their properties through pure technology one home at a time.
              </p>
            </motion.div>
          </div>

          {/* Waitlist CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="py-8 md:py-20 max-w-3xl mx-auto"
            id="waitlist-form"
          >
            <div className="relative">
              
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl blur-2xl opacity-20"></div>
              
              <div className="relative bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 md:p-10 border border-white/5 shadow-2xl">
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                    Join the Future
                  </h2>
                  <p className="text-base text-gray-400 max-w-xl mx-auto">
                    Be among the first to experience autonomous home rental in Lagos
                  </p>
                </div>

                <WaitlistForm />

            
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="mt-12 pt-8 border-t border-white/10"
                >
                  <div className="flex items-center justify-center text-blue-300">
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-400" />
                      <span className="text-sm">Your data is secure, we will never share your information with anyone or thirdparty</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </main>

        <footer className="bg-black/80 backdrop-blur-xl border-t border-white/5 py-12">
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                  <img 
                    src="/images/FIXALL LANDLORD.png" 
                    alt="FixAll Landlord Logo" 
                    className="h-10 w-auto"
                  />
                </div>
                
                <div className="flex items-center gap-6 text-sm text-blue-300">
                  <a href="/privacy" className="hover:text-white transition-colors">Privacy</a>
                  <a href="/terms" className="hover:text-white transition-colors">Terms</a>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-white/10 text-center">
                <p className="text-white/80 text-xs md:text-sm px-4 leading-relaxed">
                  © 2026 FixAll Landlord. All rights reserved. Built with ❤️ for landlords everywhere.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
