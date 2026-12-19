import { pool } from "../db/pool.js";
import type {
  BarberFilter,
  BarberStatus,
  BarberWithSalon,
  CreateBarberInput,
  UpdateBarberInput,
} from "../types/barber.js";

type BarberRow = {
  id: number;
  name: string;
  specialty: string;
  experience_years: number;
  price: number;
  status: BarberStatus;
  salon_id: number;
  salon_name: string;
};

type IdRow = {
  id: number;
};

const BARBER_WITH_SALON_SELECT = `
  SELECT
    b.id,
    b.name,
    b.specialty,
    b.experience_years,
    b.price,
    b.status,
    b.salon_id,
    s.name AS salon_name
  FROM barbers b
  INNER JOIN salons s ON s.id = b.salon_id
`;

function mapBarberRow(row: BarberRow): BarberWithSalon {
  return {
    id: row.id,
    name: row.name,
    specialty: row.specialty,
    experienceYears: row.experience_years,
    price: row.price,
    status: row.status,
    salonId: row.salon_id,
    salon: {
      id: row.salon_id,
      name: row.salon_name,
    },
  };
}

export async function findAll(filter: BarberFilter): Promise<BarberWithSalon[]> {
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (filter.specialty) {
    params.push(filter.specialty);
    conditions.push(`lower(b.specialty) = lower($${params.length})`);
  }

  if (filter.status) {
    params.push(filter.status);
    conditions.push(`lower(b.status) = lower($${params.length})`);
  }

  if (filter.maxPrice !== undefined && filter.maxPrice !== "") {
    params.push(Number(filter.maxPrice));
    conditions.push(`b.price <= $${params.length}`);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const sql = `${BARBER_WITH_SALON_SELECT} ${where} ORDER BY b.id`;

  const result = await pool.query<BarberRow>(sql, params);
  return result.rows.map(mapBarberRow);
}

export async function findById(id: number): Promise<BarberWithSalon | null> {
  const result = await pool.query<BarberRow>(
    `${BARBER_WITH_SALON_SELECT} WHERE b.id = $1`,
    [id]
  );

  const row = result.rows[0];
  return row ? mapBarberRow(row) : null;
}

export async function create(data: CreateBarberInput): Promise<BarberWithSalon> {
  const status = data.status ?? "open";
  const inserted = await pool.query<IdRow>(
    `INSERT INTO barbers (name, specialty, experience_years, price, status, salon_id)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id`,
    [data.name, data.specialty, data.experienceYears, data.price, status, data.salonId]
  );

  const created = await findById(inserted.rows[0].id);
  if (!created) {
    throw new Error("Created barber could not be loaded");
  }

  return created;
}

export async function update(
  id: number,
  data: UpdateBarberInput
): Promise<BarberWithSalon | null> {
  const fields: string[] = [];
  const params: unknown[] = [];

  if (data.name !== undefined) {
    params.push(data.name);
    fields.push(`name = $${params.length}`);
  }

  if (data.specialty !== undefined) {
    params.push(data.specialty);
    fields.push(`specialty = $${params.length}`);
  }

  if (data.experienceYears !== undefined) {
    params.push(data.experienceYears);
    fields.push(`experience_years = $${params.length}`);
  }

  if (data.price !== undefined) {
    params.push(data.price);
    fields.push(`price = $${params.length}`);
  }

  if (data.status !== undefined) {
    params.push(data.status);
    fields.push(`status = $${params.length}`);
  }

  if (data.salonId !== undefined) {
    params.push(data.salonId);
    fields.push(`salon_id = $${params.length}`);
  }

  if (fields.length === 0) {
    return null;
  }

  params.push(id);
  const sql = `UPDATE barbers SET ${fields.join(", ")} WHERE id = $${params.length} RETURNING id`;

  const result = await pool.query<IdRow>(sql, params);
  const updatedId = result.rows[0]?.id;
  if (!updatedId) {
    return null;
  }

  return findById(updatedId);
}

export async function remove(id: number): Promise<boolean> {
  const result = await pool.query<IdRow>(
    `DELETE FROM barbers WHERE id = $1 RETURNING id`,
    [id]
  );

  return (result.rowCount ?? 0) > 0;
}