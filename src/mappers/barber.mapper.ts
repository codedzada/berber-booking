import type { Barber, BarberStatus } from "../types/barber.js";

type DecimalLike = {
  toNumber?: () => number;
  toString(): string;
};

type BarberRecord = {
  id: number;
  salonId: number;
  name: string;
  specialty: string;
  experienceYears: number;
  price: number | string | DecimalLike;
  status: string;
  createdAt: Date | string;
};

function toNumber(value: number | string | DecimalLike): number {
  if (typeof value === "number") return value;
  if (typeof value === "string") return Number(value);
  if (typeof value.toNumber === "function") return value.toNumber();
  return Number(value.toString());
}

function toIsoString(value: Date | string): string {
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

export function mapBarber(record: BarberRecord): Barber {
  return {
    id: record.id,
    salonId: record.salonId,
    name: record.name,
    specialty: record.specialty,
    experienceYears: record.experienceYears,
    price: toNumber(record.price),
    status: record.status as BarberStatus,
  };
}