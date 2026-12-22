INSERT INTO salons (name, address, phone)
VALUES
    ('Baku Gentleman Salon', 'Nizami küç. 45', '+994501112233'),
    ('Khatai Barber Club', 'Xətai pr. 12', '+994502223344'),
    ('28 May Barber Studio', '28 May küç. 10', '+994503334455');

INSERT INTO barbers (name, specialty, experience_years, price, status, salon_id)
VALUES
    ('Elvin Mammadov', 'fade', 6, 15, 'open', 1),
    ('Orkhan Aliyev', 'saqqal', 4, 10, 'booked', 1),
    ('Kamran Hasanov', 'klassik', 8, 20, 'open', 2),
    ('Rashad Guliyev', 'fade', 3, 15, 'cancelled', 1),
    ('Tural Nasirov', 'saqqal', 5, 12, 'open', 2);

INSERT INTO services (name, price)
VALUES
    ('Saç Kəsimi', 20.00),
    ('Saqqal Baxımı', 15.00),
    ('Saqqal Boyama', 30.00)
ON CONFLICT (name) DO NOTHING;

INSERT INTO barber_services (barber_id, service_id)
VALUES
    (1, 1),
    (2, 1),
    (1, 2)
ON CONFLICT DO NOTHING;