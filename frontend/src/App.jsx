import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import SeatSelection from './pages/SeatSelection';
import BookingForm from './pages/BookingForm';
import Confirmation from './pages/Confirmation';
import MyBookings from './pages/MyBookings';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-800/10 rounded-full blur-3xl" />
      </div>

      <Navbar />

      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/bus/:busId/seats" element={<SeatSelection />} />
          <Route path="/bus/:busId/book" element={<BookingForm />} />
          <Route path="/confirmation/:bookingRef" element={<Confirmation />} />
          <Route path="/my-bookings" element={<MyBookings />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}
