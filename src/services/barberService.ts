import * as barbersRepository from "../repositories/barbersRepository.js";
import { mapBarber } from "../mappers/barber.mapper.js";
import type {
  Barber,
  BarberFilter,
  CreateBarberInput,
  UpdateBarberInput,
} from "../types/barber.js";

export async function listBarbers(filter: BarberFilter): Promise<Barber[]> {
  const rows = await barbersRepository.findAll(filter);
  return rows.map(mapBarber);
}

export async function getBarber(id: number): Promise<Barber | null> {
  const row = await barbersRepository.findById(id);
  return row ? mapBarber(row) : null;
}

export async function createBarber(input: CreateBarberInput): Promise<Barber> {
  const payload: CreateBarberInput = {
    ...input,
    status: input.status ?? "open",
    serviceIds: Array.isArray(input.serviceIds) ? input.serviceIds : [],
  };

  const row = await barbersRepository.create(payload);
  return mapBarber(row);
}

export async function updateBarber(
  id: number,
  input: UpdateBarberInput
): Promise<Barber | null> {
  const hasAnyField =
    input.name !== undefined ||
    input.specialty !== undefined ||
    input.experienceYears !== undefined ||
    input.price !== undefined ||
    input.status !== undefined ||
    input.salonId !== undefined;

  if (!hasAnyField) {
    throw new Error("EMPTY_UPDATE_FIELDS");
  }

  const row = await barbersRepository.update(id, input);
  return row ? mapBarber(row) : null;
}

export async function deleteBarber(id: number): Promise<boolean> {
  return barbersRepository.remove(id);
}