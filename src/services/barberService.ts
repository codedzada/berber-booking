import * as barbersRepository from "../repositories/barbersRepository.js";
import type {
  Barber,
  BarberFilter,
  CreateBarberInput,
  UpdateBarberInput,
} from "../types/barber.js";

export async function listBarbers(filter: BarberFilter): Promise<Barber[]> {
  return barbersRepository.findAll(filter);
}

export async function getBarber(id: number): Promise<Barber | null> {
  return barbersRepository.findById(id);
}

export async function createBarber(input: CreateBarberInput): Promise<Barber> {
  const payload: CreateBarberInput = {
    ...input,
    status: input.status ?? "open",
  };

  return barbersRepository.create(payload);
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

  return barbersRepository.update(id, input);
}

export async function deleteBarber(id: number): Promise<boolean> {
  return barbersRepository.remove(id);
}