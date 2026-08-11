import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Loader2,
  Bus,
  Calendar,
  MapPin,
  Armchair,
  User,
  Mail,
  Phone,
  Download,
  Home as HomeIcon,
  Ticket,
} from 'lucide-react';
import { getBooking } from '../api';

export default function Confirmation() {
  const { bookingRef } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getBooking(bookingRef)
      .then(setBooking)
      .catch(() => setError('Booking not found'))
      .finally(() => setLoading(false));
  }, [bookingRef]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <Loader2 className="w-10 h-10 text-primary-400 animate-spin" />
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-16 gap-4">
        <p className="text-white/40">{error || 'Booking not found'}</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="relative pt-24 pb-20 min-h-screen"
    >
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success header */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
          className="flex flex-col items-center text-center mb-10"
        >
          <motion.div
            animate={{ boxShadow: ['0 0 0px rgba(34,197,94,0.4)', '0 0 40px rgba(34,197,94,0.4)', '0 0 0px rgba(34,197,94,0.4)'] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mb-6"
          >
            <CheckCircle2 className="w-10 h-10 text-green-400" />
          </motion.div>
          <h1 className="font-display text-3xl font-bold mb-2">Booking Confirmed!</h1>
          <p className="text-white/50">
            Your ticket has been booked successfully. A confirmation has been sent to{' '}
            <span className="text-white/70">{booking.passenger_email}</span>.
          </p>
        </motion.div>

        {/* Ticket card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card overflow-hidden"
        >
          <div className="bg-gradient-to-r from-primary-600/20 to-accent-500/10 p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
                <Bus className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-display font-semibold">{booking.operator}</p>
                <p className="text-xs text-white/40">{booking.bus_name}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-white/40">Booking Ref</p>
              <p className="font-display font-bold text-primary-300 tracking-wide">{booking.booking_ref}</p>
            </div>
          </div>

          {/* Perforated divider */}
          <div className="relative">
            <div className="absolute -left-3 -top-3 w-6 h-6 rounded-full bg-slate-950" />
            <div className="absolute -right-3 -top-3 w-6 h-6 rounded-full bg-slate-950" />
            <div className="border-t border-dashed border-white/15 mx-6" />
          </div>

          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display font-bold text-2xl">{booking.departure_time}</p>
                <p className="text-sm text-white/40 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {booking.origin}
                </p>
              </div>
              <div className="flex-1 flex items-center px-4">
                <div className="w-2 h-2 rounded-full bg-primary-500" />
                <div className="flex-1 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500" />
                <div className="w-2 h-2 rounded-full bg-accent-500" />
              </div>
              <div className="text-right">
                <p className="font-display font-bold text-2xl">{booking.arrival_time}</p>
                <p className="text-sm text-white/40 flex items-center gap-1 justify-end">
                  <MapPin className="w-3.5 h-3.5" /> {booking.destination}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-3 rounded-xl bg-white/5 flex items-center gap-3">
                <Calendar className="w-4 h-4 text-primary-400" />
                <div>
                  <p className="text-white/40 text-xs">Travel Date</p>
                  <p>{new Date(booking.travel_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 flex items-center gap-3">
                <Armchair className="w-4 h-4 text-primary-400" />
                <div>
                  <p className="text-white/40 text-xs">Seats</p>
                  <p>{booking.seat_numbers.join(', ')}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-white/30" />
                <span>{booking.passenger_name}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-white/30" />
                <span>{booking.passenger_email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-white/30" />
                <span>{booking.passenger_phone}</span>
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs px-2 py-1 rounded-md font-medium ${
                    booking.status === 'confirmed'
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                      : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}
                >
                  {booking.status.toUpperCase()}
                </span>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/40">Total Paid</p>
                <p className="font-display font-bold text-2xl text-primary-400">₹{booking.total_amount}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => window.print()}
            className="btn-secondary flex-1 flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download Ticket
          </motion.button>
          <Link to="/my-bookings" className="flex-1">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary w-full flex items-center justify-center gap-2"
            >
              <Ticket className="w-4 h-4" />
              My Bookings
            </motion.div>
          </Link>
          <Link to="/" className="flex-1">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <HomeIcon className="w-4 h-4" />
              Book Another
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}
