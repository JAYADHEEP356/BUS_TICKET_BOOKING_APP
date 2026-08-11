from datetime import datetime, date
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class Route(db.Model):
    __tablename__ = "routes"

    id = db.Column(db.Integer, primary_key=True)
    origin = db.Column(db.String(100), nullable=False)
    destination = db.Column(db.String(100), nullable=False)
    distance_km = db.Column(db.Integer, nullable=False)
    duration_hours = db.Column(db.Float, nullable=False)

    buses = db.relationship("Bus", backref="route", lazy=True)

    def to_dict(self):
        return {
            "id": self.id,
            "origin": self.origin,
            "destination": self.destination,
            "distance_km": self.distance_km,
            "duration_hours": self.duration_hours,
        }


class Bus(db.Model):
    __tablename__ = "buses"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    operator = db.Column(db.String(100), nullable=False)
    bus_type = db.Column(db.String(50), nullable=False)
    route_id = db.Column(db.Integer, db.ForeignKey("routes.id"), nullable=False)
    departure_time = db.Column(db.String(10), nullable=False)
    arrival_time = db.Column(db.String(10), nullable=False)
    price = db.Column(db.Float, nullable=False)
    total_seats = db.Column(db.Integer, default=40)
    amenities = db.Column(db.String(255), default="")
    rating = db.Column(db.Float, default=4.0)

    bookings = db.relationship("Booking", backref="bus", lazy=True)

    def to_dict(self, travel_date=None):
        booked_seats = []
        if travel_date:
            bookings = Booking.query.filter_by(
                bus_id=self.id, travel_date=travel_date, status="confirmed"
            ).all()
            for b in bookings:
                booked_seats.extend(b.seat_numbers.split(","))

        return {
            "id": self.id,
            "name": self.name,
            "operator": self.operator,
            "bus_type": self.bus_type,
            "route_id": self.route_id,
            "origin": self.route.origin,
            "destination": self.route.destination,
            "departure_time": self.departure_time,
            "arrival_time": self.arrival_time,
            "price": self.price,
            "total_seats": self.total_seats,
            "available_seats": self.total_seats - len(booked_seats),
            "amenities": self.amenities.split(",") if self.amenities else [],
            "rating": self.rating,
            "duration_hours": self.route.duration_hours,
            "booked_seats": booked_seats if travel_date else [],
        }


class Booking(db.Model):
    __tablename__ = "bookings"

    id = db.Column(db.Integer, primary_key=True)
    booking_ref = db.Column(db.String(20), unique=True, nullable=False)
    bus_id = db.Column(db.Integer, db.ForeignKey("buses.id"), nullable=False)
    passenger_name = db.Column(db.String(100), nullable=False)
    passenger_email = db.Column(db.String(120), nullable=False)
    passenger_phone = db.Column(db.String(20), nullable=False)
    seat_numbers = db.Column(db.String(100), nullable=False)
    travel_date = db.Column(db.Date, nullable=False)
    total_amount = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(20), default="confirmed")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "booking_ref": self.booking_ref,
            "bus_id": self.bus_id,
            "bus_name": self.bus.name,
            "operator": self.bus.operator,
            "origin": self.bus.route.origin,
            "destination": self.bus.route.destination,
            "departure_time": self.bus.departure_time,
            "arrival_time": self.bus.arrival_time,
            "passenger_name": self.passenger_name,
            "passenger_email": self.passenger_email,
            "passenger_phone": self.passenger_phone,
            "seat_numbers": self.seat_numbers.split(","),
            "travel_date": self.travel_date.isoformat(),
            "total_amount": self.total_amount,
            "status": self.status,
            "created_at": self.created_at.isoformat(),
        }
