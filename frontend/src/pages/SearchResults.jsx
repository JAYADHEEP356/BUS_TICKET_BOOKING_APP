import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Filter, Bus as BusIcon, Loader2 } from 'lucide-react';
import { searchBuses } from '../api';
import BusCard from '../components/BusCard';

const sortOptions = [
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'departure', label: 'Departure Time' },
  { value: 'rating', label: 'Rating' },
];

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const from = searchParams.get('from') || '';
  const to = searchParams.get('to') || '';
  const date = searchParams.get('date') || '';

  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('price_asc');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    if (!from || !to || !date) {
      navigate('/');
      return;
    }
    setLoading(true);
    searchBuses(from, to, date)
      .then(setBuses)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [from, to, date, navigate]);

  const filtered = buses
    .filter((b) => filterType === 'all' || b.bus_type.toLowerCase().includes(filterType))
    .sort((a, b) => {
      switch (sortBy) {
        case 'price_asc': return a.price - b.price;
        case 'price_desc': return b.price - a.price;
        case 'departure': return a.departure_time.localeCompare(b.departure_time);
        case 'rating': return b.rating - a.rating;
        default: return 0;
      }
    });

  const handleSelect = (bus) => {
    navigate(`/bus/${bus.id}/seats?date=${date}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative pt-24 pb-20 min-h-screen"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/')}
            className="p-2 rounded-xl glass hover:bg-white/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          <div>
            <h1 className="font-display text-2xl font-bold">{from} → {to}</h1>
            <p className="text-white/40 text-sm">
              {new Date(date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="flex items-center gap-2 text-sm text-white/40">
            <Filter className="w-4 h-4" />
            Filters:
          </div>
          {['all', 'sleeper', 'seater', 'semi-sleeper'].map((type) => (
            <motion.button
              key={type}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-all ${
                filterType === type
                  ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                  : 'glass text-white/50 hover:text-white'
              }`}
            >
              {type === 'all' ? 'All Types' : type.replace('-', ' ')}
            </motion.button>
          ))}

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="ml-auto input-field w-auto text-sm py-1.5"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value} className="bg-slate-900">{o.label}</option>
            ))}
          </select>
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 text-primary-400 animate-spin mb-4" />
            <p className="text-white/40">Searching for buses...</p>
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-12 text-center"
          >
            <BusIcon className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <h3 className="font-display text-xl font-semibold mb-2">No buses found</h3>
            <p className="text-white/40 mb-6">Try a different route or date</p>
            <button onClick={() => navigate('/')} className="btn-primary">
              Back to Search
            </button>
          </motion.div>
        ) : (
          <>
            <p className="text-sm text-white/40 mb-4">{filtered.length} buses available</p>
            <AnimatePresence mode="popLayout">
              <div className="space-y-4">
                {filtered.map((bus) => (
                  <BusCard key={bus.id} bus={bus} travelDate={date} onSelect={handleSelect} />
                ))}
              </div>
            </AnimatePresence>
          </>
        )}
      </div>
    </motion.div>
  );
}
