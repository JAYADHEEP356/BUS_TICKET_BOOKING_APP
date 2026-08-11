import random
import string
from datetime import datetime

from flask import Flask, jsonify, request
from flask_cors import CORS

from models import db, Route, Bus, Booking
from seed import seed_database

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///bus_booking.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

CORS(app)
db.init_app(app)

with app.app_context():
    db.create_all()
    seed_database()


def generate_booking_ref():
    chars = string.ascii_uppercase + string.digits
    return "BT" + "".join(random.choices(chars, k=8))


@app.route("/api/cities", methods=["GET"])
def get_cities():
    routes = Route.query.all()
    cities = set()
    for r in routes:
        cities.add(r.origin)
        cities.add(r.destination)
    return jsonify(sorted(cities))


@app.route("/api/routes", methods=["GET"])
def get_routes():
    routes = Route.query.all()
    return jsonify([r.to_dict() for r in routes])


@app.route("/api/buses/search", methods=["GET"])
def search_buses():
    origin = request.args.get("from", "").strip()
    destination = request.args.get("to", "").strip()
    travel_date_str = request.args.get("date", "").strip()

    if not origin or not destination or not travel_date_str:
        return jsonify({"error": "Missing required parameters: from, to, date"}), 400

    try:
        travel_date = datetime.strptime(travel_date_str, "%Y-%m-%d").date()
    except ValueError:
        return jsonify({"error": "Invalid date format. Use YYYY-MM-DD"}), 400

    route = Route.query.filter_by(origin=origin, destination=destination).first()
    if not route:
        return jsonify([])

    buses = Bus.query.filter_by(route_id=route.id).all()
    return jsonify([b.to_dict(travel_date=travel_date) for b in buses])


@app.route("/api/buses/<int:bus_id>", methods=["GET"])
def get_bus(bus_id):
    travel_date_str = request.args.get("date", "").strip()
    bus = Bus.query.get_or_404(bus_id)

    travel_date = None
    if travel_date_str:
        try:
            travel_date = datetime.strptime(travel_date_str, "%Y-%m-%d").date()
        except ValueError:
            return jsonify({"error": "Invalid date format"}), 400

    return jsonify(bus.to_dict(travel_date=travel_date))


@app.route("/api/bookings", methods=["POST"])
def create_booking():
    data = request.get_json()
    required = ["bus_id", "passenger_name", "passenger_email", "passenger_phone", "seat_numbers", "travel_date"]
    for field in required:
        if not data.get(field):
            return jsonify({"error": f"Missing required field: {field}"}), 400

    try:
        travel_date = datetime.strptime(data["travel_date"], "%Y-%m-%d").date()
    except ValueError:
        return jsonify({"error": "Invalid date format"}), 400

    bus = Bus.query.get(data["bus_id"])
    if not bus:
        return jsonify({"error": "Bus not found"}), 404

    seats = data["seat_numbers"] if isinstance(data["seat_numbers"], list) else data["seat_numbers"].split(",")
    seats = [s.strip() for s in seats if s.strip()]

    existing = Booking.query.filter_by(bus_id=bus.id, travel_date=travel_date, status="confirmed").all()
    booked = set()
    for b in existing:
        booked.update(b.seat_numbers.split(","))

    for seat in seats:
        if seat in booked:
            return jsonify({"error": f"Seat {seat} is already booked"}), 409

    total_amount = bus.price * len(seats)
    booking = Booking(
        booking_ref=generate_booking_ref(),
        bus_id=bus.id,
        passenger_name=data["passenger_name"],
        passenger_email=data["passenger_email"],
        passenger_phone=data["passenger_phone"],
        seat_numbers=",".join(seats),
        travel_date=travel_date,
        total_amount=total_amount,
    )
    db.session.add(booking)
    db.session.commit()

    return jsonify(booking.to_dict()), 201


@app.route("/api/bookings/<booking_ref>", methods=["GET"])
def get_booking(booking_ref):
    booking = Booking.query.filter_by(booking_ref=booking_ref).first()
    if not booking:
        return jsonify({"error": "Booking not found"}), 404
    return jsonify(booking.to_dict())


@app.route("/api/bookings", methods=["GET"])
def list_bookings():
    email = request.args.get("email", "").strip()
    if not email:
        return jsonify({"error": "Email parameter required"}), 400

    bookings = Booking.query.filter_by(passenger_email=email).order_by(Booking.created_at.desc()).all()
    return jsonify([b.to_dict() for b in bookings])


@app.route("/api/bookings/<booking_ref>/cancel", methods=["POST"])
def cancel_booking(booking_ref):
    booking = Booking.query.filter_by(booking_ref=booking_ref).first()
    if not booking:
        return jsonify({"error": "Booking not found"}), 404

    if booking.status == "cancelled":
        return jsonify({"error": "Booking already cancelled"}), 400

    booking.status = "cancelled"
    db.session.commit()
    return jsonify(booking.to_dict())


if __name__ == "__main__":
    app.run(debug=True, port=5000)
