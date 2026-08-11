import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { getBus } from '../api';
import SeatLayout from '../components/SeatLayout';

export default function SeatSelection() {
  const { busId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const date = searchParams.get('date') || '';
  const from = searchParams.get('from') || '';
  const to = searchParams.get('to') || '';

  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    if (!date) {
      navigate('/');
      return;
    }
    getBus(busId, date)
      .then(setBus)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [busId, date, navigate]);

  const toggleSeat = (seatId) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    );
  };

  const handleContinue = () => {
    if (selectedSeats.length === 0) return;
    navigate(
      `/bus/${busId}/book?date=${date}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&seats=${selectedSeats.join(',')}`
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <Loader2 className="w-10 h-10 text-primary-400 animate-spin" />
      </div>
    );
  }

  if (!bus) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <p className="text-white/40">Bus not found</p>
      </div>
    );
  }

  const totalPrice = bus.price * selectedSeats.length;

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="relative pt-24 pb-20 min-h-screen"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <h1 className="font-display text-2xl font-bold">Select Seats</h1>
            <p className="text-white/40 text-sm">{bus.operator} · {bus.name}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seat Map */}
          <div className="lg:col-span-2 glass-card p-8">
            <SeatLayout
              bookedSeats={bus.booked_seats}
              selectedSeats={selectedSeats}
              onToggle={toggleSeat}
            />
          </div>

          {/* Summary Panel */}
          <div className="space-y-6">
            <motion.div
              layout
              className="glass-card p-6 sticky top-24"
            >
              <h3 className="font-display font-semibold text-lg mb-4">Booking Summary</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/40">Route</span>
                  <span>{from} → {to}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Date</span>
                  <span>{new Date(date).toLocaleDateString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Departure</span>
                  <span>{bus.departure_time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Bus Type</span>
                  <span>{bus.bus_type}</span>
                </div>
              </div>

              <div className="border-t border-white/5 my-4" />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Selected Seats</span>
                  <span>{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Price per seat</span>
                  <span>₹{bus.price}</span>
                </div>
              </div>

              <div className="border-t border-white/5 my-4" />

              <div className="flex justify-between items-center mb-6">
                <span className="font-semibold">Total</span>
                <motion.span
                  key={totalPrice}
                  initial={{ scale: 1.2, color: '#818cf8' }}
                  animate={{ scale: 1, color: '#ffffff' }}
                  className="font-display font-bold text-2xl text-primary-400"
                >
                  ₹{totalPrice}
                </motion.span>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleContinue}
                disabled={selectedSeats.length === 0}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
