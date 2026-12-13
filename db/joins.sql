SELECT b.id, b.name, b.specialty, b.status, s.name AS salon
FROM barbers b
INNER JOIN salons s ON s.id = b.salon_id
WHERE b.status = 'open'
ORDER BY b.id;

SELECT s.id, s.name AS salon, COUNT (b.id)::int AS barber_count
FROM salons s
LEFT JOIN barbers b ON b.salon_id = s.id
GROUP BY s.id, s.name
ORDER BY s.id;