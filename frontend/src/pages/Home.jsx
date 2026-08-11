import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, ArrowRightLeft, Sparkles, Shield, Clock, Star } from 'lucide-react';
import { getCities } from '../api';

const features = [
  { icon: Sparkles, title: 'Premium Comfort', desc: 'AC Sleeper & Semi-Sleeper buses with top amenities' },
  { icon: Shield, title: 'Secure Booking', desc: 'Instant confirmation with secure payment gateway' },
  { icon: Clock, title: 'Live Tracking', desc: 'Real-time seat availability and booking status' },
  { icon: Star, title: 'Top Rated', desc: '4+ rated operators with verified reviews' },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Home() {
  const navigate = useNavigate();
  const [cities, setCities] = useState([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getCities().then(setCities).catch(console.error);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDate(tomorrow.toISOString().split('T')[0]);
  }, []);

  const swapCities = () => {
    setFrom(to);
    setTo(from);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!from || !to || !date) return;
    if (from === to) return;
    setLoading(true);
    navigate(`/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`);
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="relative pt-16">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="text-center mb-12"
          >
            <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary-300 mb-6">
              <Sparkles className="w-4 h-4" />
              India's Smartest Bus Booking Platform
            </motion.div>

            <motion.h1 variants={item} className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              Your Journey,
              <br />
              <span className="gradient-text">Our Priority</span>
            </motion.h1>

            <motion.p variants={item} className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto">
              Search, compare, and book bus tickets across 100+ routes.
              Premium comfort at the best prices.
            </motion.p>
          </motion.div>

          {/* Search Form */}
          <motion.form
            variants={item}
            initial="hidden"
            animate="show"
            onSubmit={handleSearch}
            className="glass-card p-6 sm:p-8 max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              <div className="relative">
                <label className="block text-sm font-medium text-white/60 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" /> From
                </label>
                <select
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="input-field appearance-none cursor-pointer"
                  required
                >
                  <option value="" className="bg-slate-900">Select city</option>
                  {cities.map((c) => (
                    <option key={c} value={c} className="bg-slate-900">{c}</option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-white/60 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" /> To
                </label>
                <select
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="input-field appearance-none cursor-pointer"
                  required
                >
                  <option value="" className="bg-slate-900">Select city</option>
                  {cities.filter((c) => c !== from).map((c) => (
                    <option key={c} value={c} className="bg-slate-900">{c}</option>
                  ))}
                </select>
                <motion.button
                  type="button"
                  whileHover={{ rotate: 180, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={swapCities}
                  className="absolute -right-2 top-8 sm:top-9 z-10 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center shadow-lg shadow-primary-500/30 lg:hidden"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                </motion.button>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" /> Date
                </label>
                <input
                  type="date"
                  value={date}
                  min={minDate}
                  onChange={(e) => setDate(e.target.value)}
                  className="input-field"
                  required
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading || from === to}
                className="btn-primary flex items-center justify-center gap-2 h-[50px]"
              >
                <Search className="w-5 h-5" />
                {loading ? 'Searching...' : 'Search Buses'}
              </motion.button>
            </div>

            <div className="hidden lg:flex justify-center -mt-6 mb-2">
              <motion.button
                type="button"
                whileHover={{ rotate: 180 }}
                onClick={swapCities}
                className="w-10 h-10 bg-primary-500/20 border border-primary-500/30 rounded-full flex items-center justify-center hover:bg-primary-500/30 transition-colors"
              >
                <ArrowRightLeft className="w-4 h-4 text-primary-400" />
              </motion.button>
            </div>
          </motion.form>

          {/* Floating bus illustration */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:block absolute right-10 top-1/3 opacity-10"
          >
            <svg width="200" height="120" viewBox="0 0 200 120" fill="none">
              <rect x="20" y="30" width="160" height="60" rx="8" fill="currentColor" className="text-primary-500" />
              <rect x="30" y="40" width="30" height="20" rx="2" fill="currentColor" className="text-primary-300" opacity="0.5" />
              <rect x="70" y="40" width="30" height="20" rx="2" fill="currentColor" className="text-primary-300" opacity="0.5" />
              <rect x="110" y="40" width="30" height="20" rx="2" fill="currentColor" className="text-primary-300" opacity="0.5" />
              <rect x="150" y="40" width="20" height="20" rx="2" fill="currentColor" className="text-primary-300" opacity="0.5" />
              <circle cx="50" cy="95" r="12" fill="currentColor" className="text-primary-700" />
              <circle cx="150" cy="95" r="12" fill="currentColor" className="text-primary-700" />
            </svg>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">Why Choose BusGo?</h2>
            <p className="text-white/50 max-w-xl mx-auto">Experience seamless bus booking with premium features</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card p-6 group cursor-default"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-primary-400" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-center mb-12">Popular Routes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              ['Mumbai', 'Pune', '₹450'],
              ['Delhi', 'Jaipur', '₹550'],
              ['Bangalore', 'Chennai', '₹900'],
              ['Mumbai', 'Goa', '₹950'],
              ['Delhi', 'Agra', '₹400'],
              ['Hyderabad', 'Bangalore', '₹950'],
            ].map(([origin, dest, price], i) => (
              <motion.button
                key={`${origin}-${dest}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.03 }}
                onClick={() => {
                  setFrom(origin);
                  setTo(dest);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="glass-card p-5 text-left hover:border-primary-500/30 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{origin} → {dest}</p>
                    <p className="text-sm text-white/40 mt-1">Starting from {price}</p>
                  </div>
                  <ArrowRightLeft className="w-5 h-5 text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity rotate-90" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
