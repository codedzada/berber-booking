import type { Request, Response } from "express";
import * as barberService from "../services/barberService.js";
import type { BarberFilter } from "../types/barber.js";

export async function getBarbers(req: Request, res: Response): Promise<void> {
  const filter: BarberFilter = {
    specialty:
      typeof req.query.specialty === "string" ? req.query.specialty : undefined,
    status:
      typeof req.query.status === "string" ? req.query.status : undefined,
    maxPrice:
      typeof req.query.maxPrice === "string" ? req.query.maxPrice : undefined,
  };

  const barbers = await barberService.listBarbers(filter);
  res.json(barbers);
  return;
}

export async function getBarberById(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const barber = await barberService.getBarber(id);

  if (!barber) {
    res.status(404).json({ error: "Barber Tapilmadi" });
    return;
  }

  res.json(barber);
  return;
}

export async function createBarber(req: Request, res: Response): Promise<void> {
  const { name, specialty, experienceYears, price, status } = req.body;

  const created = await barberService.createBarber({
    name,
    specialty,
    experienceYears: Number(experienceYears),
    price: Number(price),
    status,
  });

  res.status(201).json(created);
  return;
}

export async function updateBarber(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const { name, specialty, experienceYears, price, status } = req.body;

  try {
    const updated = await barberService.updateBarber(id, {
      name,
      specialty,
      experienceYears:
        experienceYears !== undefined ? Number(experienceYears) : undefined,
      price: price !== undefined ? Number(price) : undefined,
      status,
    });

    if (!updated) {
      res.status(404).json({ error: "Barber tapılmadı" });
      return;
    }

    res.json(updated);
    return;
  } catch (err) {
    if (err instanceof Error && err.message === "EMPTY_UPDATE_FIELDS") {
      res.status(400).json({ error: "Yenilənmək üçün sahə göndərilməyib" });
      return;
    }
    throw err;
  }
}

export async function deleteBarber(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const deleted = await barberService.deleteBarber(id);

  if (!deleted) {
    res.status(404).json({ error: "Barber tapılmadı" });
    return;
  }

  res.status(204).end();
  return;
}