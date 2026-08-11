import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CreditCard, Loader2, User, Mail, Phone } from 'lucide-react';
import { getBus, createBooking } from '../api';

export default function BookingForm() {
  const { busId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const date = searchParams.get('date') || '';
  const from = searchParams.get('from') || '';
  const to = searchParams.get('to') || '';
  const seatsParam = searchParams.get('seats') || '';
  const seats = seatsParam ? seatsParam.split(',') : [];

  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    passenger_name: '',
    passenger_email: '',
    passenger_phone: '',
  });

  useEffect(() => {
    if (!date || seats.length === 0) {
      navigate('/');
      return;
    }
    getBus(busId, date)
      .then(setBus)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [busId, date, seats.length, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const booking = await createBooking({
        bus_id: parseInt(busId),
        passenger_name: form.passenger_name,
        passenger_email: form.passenger_email,
        passenger_phone: form.passenger_phone,
        seat_numbers: seats,
        travel_date: date,
      });
      navigate(`/confirmation/${booking.booking_ref}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Booking failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <Loader2 className="w-10 h-10 text-primary-400 animate-spin" />
      </div>
    );
  }

  const totalPrice = bus ? bus.price * seats.length : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="relative pt-24 pb-20 min-h-screen"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl glass hover:bg-white/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          <div>
            <h1 className="font-display text-2xl font-bold">Passenger Details</h1>
            <p className="text-white/40 text-sm">Fill in your details to complete the booking</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
            <div className="glass-card p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">
                  <User className="w-4 h-4 inline mr-1" /> Full Name
                </label>
                <input
                  type="text"
                  name="passenger_name"
                  value={form.passenger_name}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">
                  <Mail className="w-4 h-4 inline mr-1" /> Email
                </label>
                <input
                  type="email"
                  name="passenger_email"
                  value={form.passenger_email}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">
                  <Phone className="w-4 h-4 inline mr-1" /> Phone Number
                </label>
                <input
                  type="tel"
                  name="passenger_phone"
                  value={form.passenger_phone}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="+91 9876543210"
                  pattern="[0-9+\s-]{10,15}"
                  required
                />
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
              >
                {error}
              </motion.div>
            )}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={submitting}
              className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-lg"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="w-5 h-5" />
                  Pay ₹{totalPrice} & Confirm
                </>
              )}
            </motion.button>
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <motion.div layout className="glass-card p-6 sticky top-24">
              <h3 className="font-display font-semibold text-lg mb-4">Order Summary</h3>

              {bus && (
                <div className="space-y-3 text-sm">
                  <div className="p-3 rounded-xl bg-white/5">
                    <p className="font-medium">{bus.operator}</p>
                    <p className="text-white/40 text-xs">{bus.name} · {bus.bus_type}</p>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-white/40">Route</span>
                    <span>{from} → {to}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Date</span>
                    <span>{new Date(date).toLocaleDateString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Time</span>
                    <span>{bus.departure_time} - {bus.arrival_time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Seats</span>
                    <span>{seats.join(', ')}</span>
                  </div>

                  <div className="border-t border-white/5 my-3" />

                  <div className="flex justify-between">
                    <span className="text-white/40">{seats.length} × ₹{bus.price}</span>
                    <span>₹{totalPrice}</span>
                  </div>

                  <div className="border-t border-white/5 my-3" />

                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-lg">Total</span>
                    <span className="font-display font-bold text-2xl text-primary-400">₹{totalPrice}</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
