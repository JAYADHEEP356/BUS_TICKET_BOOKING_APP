import { motion } from 'framer-motion';

const TOTAL_ROWS = 10;
const SEATS_PER_ROW = 4;
const AISLE_AFTER = 2;

export default function SeatLayout({ bookedSeats = [], selectedSeats = [], onToggle, maxSeats = 6 }) {
  const seats = [];
  for (let row = 1; row <= TOTAL_ROWS; row++) {
    for (let col = 1; col <= SEATS_PER_ROW; col++) {
      const seatNum = `${row}${String.fromCharCode(64 + col)}`;
      seats.push({ id: seatNum, row, col });
    }
  }

  const getSeatStatus = (seatId) => {
    if (bookedSeats.includes(seatId)) return 'booked';
    if (selectedSeats.includes(seatId)) return 'selected';
    return 'available';
  };

  const handleClick = (seatId) => {
    const status = getSeatStatus(seatId);
    if (status === 'booked') return;
    if (status === 'available' && selectedSeats.length >= maxSeats) return;
    onToggle(seatId);
  };

  const rows = Array.from({ length: TOTAL_ROWS }, (_, i) => i + 1);

  return (
    <div className="relative">
      {/* Driver area */}
      <div className="flex justify-end mb-6 pr-4">
        <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-white/20" />
        </div>
        <span className="text-xs text-white/30 ml-2 self-center">Driver</span>
      </div>

      {/* Seat grid */}
      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row} className="flex items-center justify-center gap-3">
            <span className="text-xs text-white/20 w-6 text-right">{row}</span>
            <div className="flex gap-2">
              {seats
                .filter((s) => s.row === row)
                .map((seat) => {
                  const status = getSeatStatus(seat.id);
                  return (
                    <motion.button
                      key={seat.id}
                      whileHover={status !== 'booked' ? { scale: 1.15 } : {}}
                      whileTap={status !== 'booked' ? { scale: 0.9 } : {}}
                      onClick={() => handleClick(seat.id)}
                      disabled={status === 'booked'}
                      className={`
                        w-10 h-10 rounded-lg text-xs font-medium transition-all duration-200
                        flex items-center justify-center
                        ${status === 'booked'
                          ? 'bg-red-500/20 text-red-400/50 cursor-not-allowed border border-red-500/20'
                          : status === 'selected'
                          ? 'bg-primary-500 text-white seat-selected border border-primary-400'
                          : 'bg-green-500/10 text-green-400 border border-green-500/20 seat-available hover:bg-green-500/20 cursor-pointer'
                        }
                        ${seat.col === AISLE_AFTER ? 'mr-6' : ''}
                      `}
                    >
                      {seat.id}
                    </motion.button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-8 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-500/10 border border-green-500/20" />
          <span className="text-white/40">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-primary-500 border border-primary-400" />
          <span className="text-white/40">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500/20 border border-red-500/20" />
          <span className="text-white/40">Booked</span>
        </div>
      </div>
    </div>
  );
}
