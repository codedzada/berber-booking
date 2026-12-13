DROP TABLE IF EXISTS barbers;
DROP TABLE IF EXISTS salons;

CREATE TABLE salons (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name text NOT NULL,
    address text NOT NULL,
    phone text NOT NULL
);

CREATE TABLE barbers (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    salon_id integer NOT NULL REFERENCES salons(id),
    name text NOT NULL,
    specialty text NOT NULL,
    experience_years integer NOT NULL CHECK (experience_years >= 0),
    price numeric(18,2) NOT NULL CHECK (price >= 0),
    status text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'booked', 'cancelled'))
);