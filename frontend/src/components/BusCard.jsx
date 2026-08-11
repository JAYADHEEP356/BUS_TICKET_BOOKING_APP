import { motion } from 'framer-motion';
import { Clock, Star, Wifi, Users, ChevronRight, Armchair } from 'lucide-react';

const amenityIcons = { WiFi: Wifi, USB: Armchair, Blanket: Armchair, Meal: Armchair, Water: Armchair };

export default function BusCard({ bus, travelDate, onSelect }) {
  const seatsPercent = ((bus.total_seats - bus.available_seats) / bus.total_seats) * 100;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ scale: 1.01 }}
      className="glass-card p-6 hover:border-primary-500/20 transition-all group"
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        {/* Bus Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-display font-semibold text-lg">{bus.operator}</h3>
              <p className="text-sm text-white/40">{bus.name} · {bus.bus_type}</p>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-green-500/10 text-green-400 text-sm">
              <Star className="w-3.5 h-3.5 fill-current" />
              {bus.rating}
            </div>
          </div>

          {/* Timeline */}
          <div className="flex items-center gap-4 my-4">
            <div className="text-center">
              <p className="font-display font-bold text-xl">{bus.departure_time}</p>
              <p className="text-xs text-white/40">{bus.origin}</p>
            </div>

            <div className="flex-1 flex flex-col items-center">
              <p className="text-xs text-white/40 mb-1">{bus.duration_hours}h</p>
              <div className="w-full flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-primary-500" />
                <div className="flex-1 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 relative">
                  <motion.div
                    className="absolute inset-0 bg-primary-400/50"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
                <div className="w-2 h-2 rounded-full bg-accent-500" />
              </div>
            </div>

            <div className="text-center">
              <p className="font-display font-bold text-xl">{bus.arrival_time}</p>
              <p className="text-xs text-white/40">{bus.destination}</p>
            </div>
          </div>

          {/* Amenities & Seats */}
          <div className="flex flex-wrap items-center gap-3">
            {bus.amenities.slice(0, 4).map((a) => (
              <span key={a} className="text-xs px-2 py-1 rounded-md bg-white/5 text-white/50">
                {a}
              </span>
            ))}
            <span className="flex items-center gap-1 text-xs text-white/40">
              <Users className="w-3.5 h-3.5" />
              {bus.available_seats} seats left
            </span>
          </div>

          {/* Seat availability bar */}
          <div className="mt-3 h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${100 - seatsPercent}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`h-full rounded-full ${
                bus.available_seats > 10 ? 'bg-green-500' : bus.available_seats > 3 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
            />
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-4 lg:min-w-[160px] lg:border-l lg:border-white/5 lg:pl-6">
          <div className="text-right">
            <p className="text-xs text-white/40">Starting from</p>
            <p className="font-display font-bold text-2xl text-primary-400">₹{bus.price}</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(bus)}
            disabled={bus.available_seats === 0}
            className="btn-primary flex items-center gap-2 text-sm py-2.5 px-5 disabled:opacity-40"
          >
            Select Seats
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
