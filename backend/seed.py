from models import db, Route, Bus


def seed_database():
    if Route.query.first():
        return

    routes = [
        Route(origin="Mumbai", destination="Pune", distance_km=148, duration_hours=3.5),
        Route(origin="Mumbai", destination="Goa", distance_km=590, duration_hours=10.0),
        Route(origin="Delhi", destination="Jaipur", distance_km=280, duration_hours=5.0),
        Route(origin="Delhi", destination="Agra", distance_km=230, duration_hours=4.0),
        Route(origin="Bangalore", destination="Chennai", distance_km=350, duration_hours=6.5),
        Route(origin="Bangalore", destination="Hyderabad", distance_km=570, duration_hours=9.0),
        Route(origin="Chennai", destination="Coimbatore", distance_km=495, duration_hours=7.5),
        Route(origin="Kolkata", destination="Bhubaneswar", distance_km=440, duration_hours=8.0),
        Route(origin="Pune", destination="Goa", distance_km=450, duration_hours=8.5),
        Route(origin="Hyderabad", destination="Bangalore", distance_km=570, duration_hours=9.0),
    ]
    db.session.add_all(routes)
    db.session.commit()

    buses_data = [
        ("Volvo Multi-Axle", "VRL Travels", "AC Sleeper", 1, "06:00", "09:30", 650, "WiFi,USB,Blanket,Water"),
        ("Scania Luxury", "Neeta Travels", "AC Seater", 1, "08:30", "12:00", 450, "WiFi,USB,Water"),
        ("Mercedes Benz", "Purple Travels", "AC Sleeper", 1, "14:00", "17:30", 750, "WiFi,USB,Blanket,Meal,Water"),
        ("Volvo Multi-Axle", "Paulo Travels", "AC Sleeper", 1, "22:00", "01:30", 700, "WiFi,USB,Blanket,Water"),
        ("Volvo Multi-Axle", "Konkan Kanya", "AC Sleeper", 2, "20:00", "06:00", 1200, "WiFi,USB,Blanket,Meal,Water"),
        ("Scania Semi-Sleeper", "Ganesh Travels", "AC Semi-Sleeper", 2, "21:30", "07:30", 950, "WiFi,USB,Blanket,Water"),
        ("Volvo Multi-Axle", "Rajasthan Roadways", "AC Seater", 3, "07:00", "12:00", 550, "WiFi,Water"),
        ("Mercedes Benz", "Shrinath Travels", "AC Sleeper", 3, "23:00", "04:00", 800, "WiFi,USB,Blanket,Water"),
        ("Scania Luxury", "UPSRTC", "AC Seater", 4, "06:30", "10:30", 400, "Water"),
        ("Volvo Multi-Axle", "SRS Travels", "AC Sleeper", 5, "22:30", "04:30", 900, "WiFi,USB,Blanket,Meal,Water"),
        ("Mercedes Benz", "KPN Travels", "AC Sleeper", 5, "20:00", "02:00", 850, "WiFi,USB,Blanket,Water"),
        ("Scania Semi-Sleeper", "Parveen Travels", "AC Semi-Sleeper", 6, "21:00", "06:30", 1100, "WiFi,USB,Blanket,Meal,Water"),
        ("Volvo Multi-Axle", "Orange Travels", "AC Sleeper", 6, "19:30", "05:00", 1050, "WiFi,USB,Blanket,Water"),
        ("Mercedes Benz", "Kallada Travels", "AC Sleeper", 7, "22:00", "05:30", 750, "WiFi,USB,Blanket,Water"),
        ("Scania Luxury", "KPN Travels", "AC Seater", 8, "08:00", "16:00", 600, "WiFi,Water"),
        ("Volvo Multi-Axle", "Paulo Travels", "AC Sleeper", 9, "20:30", "05:00", 800, "WiFi,USB,Blanket,Meal,Water"),
        ("Mercedes Benz", "VRL Travels", "AC Sleeper", 10, "21:00", "06:00", 950, "WiFi,USB,Blanket,Water"),
    ]

    for name, operator, bus_type, route_id, dep, arr, price, amenities in buses_data:
        db.session.add(
            Bus(
                name=name,
                operator=operator,
                bus_type=bus_type,
                route_id=route_id,
                departure_time=dep,
                arrival_time=arr,
                price=price,
                total_seats=40,
                amenities=amenities,
                rating=round(3.5 + (route_id % 3) * 0.5, 1),
            )
        )

    db.session.commit()
