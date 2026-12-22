SELECT
    b.id AS barber_id,
    b.name AS barber_name,
    s.id AS service_id,
    s.name AS service_name,
    s.price AS service_price
FROM barber_services bs
JOIN barbers b ON b.id = bs.barber_id
JOIN services s ON s.id = bs.service_id
ORDER BY b.name, s.name;

SELECT
    s.id AS service_id,
    s.name AS service_name,
    COUNT(bs.barber_id) AS barber_count,
    COALESCE(SUM(b.price), 0) AS total_barber_price
FROM services s
LEFT JOIN barber_services bs ON bs.service_id = s.id
LEFT JOIN barbers b ON b.id = bs.barber_id
GROUP BY s.id, s.name
ORDER BY barber_count DESC, s.name;

SELECT
    s.id AS service_id,
    s.name AS service_name,
    COUNT(bs.barber_id) AS barber_count
FROM services s
JOIN barber_services bs ON bs.service_id = s.id
GROUP BY s.id, s.name
HAVING COUNT(bs.barber_id) >= 2;