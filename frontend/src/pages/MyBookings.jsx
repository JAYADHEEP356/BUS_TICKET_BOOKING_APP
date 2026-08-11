import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Mail,
  Loader2,
  Ticket,
  MapPin,
  Calendar,
  Armchair,
  XCircle,
  CheckCircle2,
  Bus as BusIcon,
} from 'lucide-react';
import { listBookings, cancelBooking } from '../api';

export default function MyBookings() {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');
  const [cancellingRef, setCancellingRef] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setError('');
    try {
      const data = await listBookings(email);
      setBookings(data);
      setSearched(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (ref) => {
    setCancellingRef(ref);
    try {
      const updated = await cancelBooking(ref);
      setBookings((prev) => prev.map((b) => (b.booking_ref === ref ? updated : b)));
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to cancel booking');
    } finally {
      setCancellingRef(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="relative pt-24 pb-20 min-h-screen"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary-300 mb-4"
          >
            <Ticket className="w-4 h-4" />
            My Bookings
          </motion.div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3">Find Your Tickets</h1>
          <p className="text-white/50">Enter the email you used while booking to view your tickets</p>
        </div>

        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-4 sm:p-5 flex flex-col sm:flex-row items-stretch gap-3 mb-10"
        >
          <div className="relative flex-1">
            <Mail className="w-4 h-4 text-white/30 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="input-field pl-11"
              required
            />
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className="btn-primary flex items-center justify-center gap-2 px-6"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            {loading ? 'Searching...' : 'Search'}
          </motion.button>
        </motion.form>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-6"
          >
            {error}
          </motion.div>
        )}

        {searched && !loading && bookings.length === 0 && !error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-12 text-center"
          >
            <Ticket className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <h3 className="font-display text-xl font-semibold mb-2">No bookings found</h3>
            <p className="text-white/40 mb-6">We couldn't find any tickets for this email</p>
            <Link to="/" className="btn-primary inline-flex">
              Book a Ticket
            </Link>
          </motion.div>
        )}

        <AnimatePresence mode="popLayout">
          <div className="space-y-4">
            {bookings.map((b) => (
              <motion.div
                key={b.booking_ref}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
                      <BusIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-display font-semibold">{b.operator}</p>
                      <p className="text-xs text-white/40">{b.bus_name} · Ref: {b.booking_ref}</p>
                    </div>
                  </div>
                  <span
                    className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-md font-medium ${
                      b.status === 'confirmed'
                        ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                        : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}
                  >
                    {b.status === 'confirmed' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                    {b.status.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-primary-400" />
                    <span>{b.origin} → {b.destination}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-primary-400" />
                    <span>{new Date(b.travel_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Armchair className="w-3.5 h-3.5 text-primary-400" />
                    <span>{b.seat_numbers.join(', ')}</span>
                  </div>
                  <div className="text-white/40">
                    {b.departure_time} - {b.arrival_time}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                  <div>
                    <p className="text-xs text-white/40">Total Paid</p>
                    <p className="font-display font-bold text-lg text-primary-400">₹{b.total_amount}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link to={`/confirmation/${b.booking_ref}`} className="text-sm text-white/50 hover:text-white transition-colors">
                      View Ticket
                    </Link>
                    {b.status === 'confirmed' && (
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleCancel(b.booking_ref)}
                        disabled={cancellingRef === b.booking_ref}
                        className="text-sm px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors disabled:opacity-50"
                      >
                        {cancellingRef === b.booking_ref ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          'Cancel'
                        )}
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
