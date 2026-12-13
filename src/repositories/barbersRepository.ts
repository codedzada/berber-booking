import { pool } from "../db/pool.js";
import type {
  Barber,
  BarberFilter,
  CreateBarberInput,
  UpdateBarberInput,
} from "../types/barber.js";

const COLUMNS = `id, name, specialty, experience_years AS "experienceYears", price, status, salon_id AS "salonId"`;

export async function findAll(filter: BarberFilter): Promise<Barber[]> {
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (filter.specialty) {
    params.push(filter.specialty);
    conditions.push(`lower(specialty) = lower($${params.length})`);
  }

  if (filter.status) {
    params.push(filter.status);
    conditions.push(`lower(status) = lower($${params.length})`);
  }

  if (filter.maxPrice !== undefined && filter.maxPrice !== "") {
    params.push(Number(filter.maxPrice));
    conditions.push(`price <= $${params.length}`);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const sql = `SELECT ${COLUMNS} FROM barbers ${where} ORDER BY id`;

  const result = await pool.query<Barber>(sql, params);
  return result.rows;
}

export async function findById(id: number): Promise<Barber | null> {
  const result = await pool.query<Barber>(
    `SELECT ${COLUMNS} FROM barbers WHERE id = $1`,
    [id]
  );

  return result.rows[0] ?? null;
}

export async function create(data: CreateBarberInput): Promise<Barber> {
  const status = data.status ?? "open";
  const result = await pool.query<Barber>(
    `INSERT INTO barbers (name, specialty, experience_years, price, status, salon_id)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${COLUMNS}`,
    [data.name, data.specialty, data.experienceYears, data.price, status, data.salonId]
  );

  return result.rows[0];
}

export async function update(
  id: number,
  data: UpdateBarberInput
): Promise<Barber | null> {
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
  const sql = `UPDATE barbers SET ${fields.join(", ")} WHERE id = $${params.length} RETURNING ${COLUMNS}`;

  const result = await pool.query<Barber>(sql, params);
  return result.rows[0] ?? null;
}

export async function remove(id: number): Promise<boolean> {
  const result = await pool.query(
    `DELETE FROM barbers WHERE id = $1`,
    [id]
  );

  return (result.rowCount ?? 0) > 0;
}