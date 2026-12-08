import { Request, Response } from "express";

import { pool } from "../db/pool.js";

const COLUMNS = `id, name, specialty, experience_years AS "experienceYears", price, status`;

export async function getBarbers(req: Request, res: Response): Promise<void> {
  const { specialty, status, maxPrice } = req.query;
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (specialty) {
    params.push(specialty);
    conditions.push(`lower(specialty) = lower($${params.length})`);
  }

  if (status) {
    params.push(status);
    conditions.push(`lower(status) = lower($${params.length})`);
  }

  if (maxPrice !== undefined && maxPrice !== "") {
    params.push(Number(maxPrice));
    conditions.push(`price <= $${params.length}`);
  }

  const where =
  conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const sql = `SELECT ${COLUMNS} FROM barbers ${where} ORDER BY id`;

  console.log(sql, params);

  const result = await pool.query(sql, params);
  res.json(result.rows);
}

export async function getBarberById(req: Request, res: Response): Promise <void> {
  const id = Number(req.params.id);
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM barbers WHERE id = $1`,
    [id]
  );
  const barber = result.rows[0];

  if (!barber) {
    res.status(404).json({ error: "Barber Tapilmadi" });
    return 
  }
  res.json(barber);
}

export async function createBarber(req: Request, res: Response): Promise<void> {
  const { name, specialty, experienceYears, price, status = "open" } = req.body;

  const result = await pool.query(
    `INSERT INTO barbers (name, specialty, experience_years, price, status)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING ${COLUMNS}`,
    [name, specialty, experienceYears, price, status]
  );

  res.status(201).json(result.rows[0]);
}

export async function updateBarber(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const { name, specialty, experienceYears, price, status } = req.body;

  const fields: string[] = [];
  const params: unknown[] = [];

  if (name !== undefined) {
    params.push(name);
    fields.push(`name = $${params.length}`);
  }

  if (specialty !== undefined) {
    params.push(specialty);
    fields.push(`specialty = $${params.length}`);
  }

  if (experienceYears !== undefined) {
    params.push(experienceYears);
    fields.push(`experience_years = $${params.length}`);
  }

  if (price !== undefined) {
    params.push(price);
    fields.push(`price = $${params.length}`);
  }

  if (status !== undefined) {
    params.push(status);
    fields.push(`status = $${params.length}`);
  }

  if (fields.length === 0) {
   res.status(400).json({ error: "Yenilənmək üçün sahə göndərilməyib" });
    return 
  }

  params.push(id);
  const sql = `UPDATE barbers SET ${fields.join(", ")} WHERE id = $${params.length} RETURNING ${COLUMNS}`;

  const result = await pool.query(sql, params);

  if (result.rowCount === 0) {
    res.status(404).json({ error: "Barber tapılmadı" });
     return
  }

  res.json(result.rows[0]);
}

export async function deleteBarber(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const result = await pool.query(
    `DELETE FROM barbers WHERE id = $1`,
    [id]
  );

  if (result.rowCount === 0) {
    res.status(404).json({ error: "Barber tapılmadı" });
    return
  }

  res.status(204).end();
}