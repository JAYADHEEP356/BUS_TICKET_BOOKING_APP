# BusGo — Bus Ticket Booking App

Full-stack bus ticket booking application.
- **Frontend:** React (Vite) + Tailwind CSS + Framer Motion + React Router
- **Backend:** Flask + SQLAlchemy (SQLite)

## Features
- Animated landing page with city search (from / to / date)
- Search results with sorting & filtering by bus type
- Interactive seat map (booked / available / selected states)
- Passenger details + booking confirmation with order summary
- Ticket confirmation page with a printable/downloadable ticket
- "My Bookings" lookup by email, with cancel-booking support
- Fully seeded demo data: 10 routes, 17 buses across India

## Project structure
```
bus-ticket-booking/
├── backend/
│   ├── app.py            # Flask routes (REST API)
│   ├── models.py         # SQLAlchemy models: Route, Bus, Booking
│   ├── seed.py           # Demo data seeding
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── pages/         # Home, SearchResults, SeatSelection, BookingForm, Confirmation, MyBookings
    │   ├── components/    # Navbar, BusCard, SeatLayout
    │   ├── api.js          # Axios API client
    │   └── App.jsx
    ├── package.json
    └── vite.config.js
```

## Running locally

### 1. Backend (Flask API — port 5000)
```bash
cd backend
python3 -m venv venv
source venv/bin/activate       # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
This creates `bus_booking.db` (SQLite) and auto-seeds demo routes/buses on first run.
API will be live at `http://localhost:5000`.

### 2. Frontend (React — port 5173)
In a new terminal:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`. Vite is configured to proxy `/api/*` requests to the Flask backend on port 5000, so **no CORS setup or env vars are needed** — just run both servers.

## API endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cities` | List all cities served |
| GET | `/api/routes` | List all routes |
| GET | `/api/buses/search?from=&to=&date=` | Search buses for a route/date |
| GET | `/api/buses/<id>?date=` | Get a single bus (with seat availability for that date) |
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings/<booking_ref>` | Get a booking by reference |
| GET | `/api/bookings?email=` | List bookings for a passenger email |
| POST | `/api/bookings/<booking_ref>/cancel` | Cancel a booking |

## Try it out
Search **Mumbai → Pune** or **Delhi → Jaipur** for any date from tomorrow onward — both routes have multiple buses seeded.

## Notes
- Payment is simulated (no real payment gateway integration) — clicking "Pay & Confirm" instantly creates the booking.
- The SQLite DB file is created automatically; delete `backend/bus_booking.db` to reset all data back to the seed set.
