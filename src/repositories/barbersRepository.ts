import { prisma } from "../db/prisma.js";
import type { BarberStatus } from "../generated/prisma/enums.js";
import type {
  BarberFilter,
  CreateBarberInput,
  UpdateBarberInput,
} from "../types/barber.js";

const barberIncludeSalon = {
  salon: {
    select: {
      id: true,
      name: true,
    },
  },
} as const;

function toPrismaStatus(status?: string): BarberStatus | undefined {
  if (status === "open" || status === "closed") {
    return status;
  }
  return undefined;
}

function isPrismaNotFound(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code?: string }).code === "P2025"
  );
}

export async function findAll(filter: BarberFilter) {
  const status = toPrismaStatus(filter.status);

  return prisma.barber.findMany({
    where: {
      ...(filter.specialty
        ? { specialty: { equals: filter.specialty, mode: "insensitive" } }
        : {}),
      ...(status ? { status } : {}),
      ...(filter.maxPrice !== undefined && filter.maxPrice !== ""
        ? { price: { lte: Number(filter.maxPrice) } }
        : {}),
    },
    include: barberIncludeSalon,
    orderBy: { id: "asc" },
  });
}

export async function findById(id: number) {
  return prisma.barber.findUnique({
    where: { id },
    include: barberIncludeSalon,
  });
}

export async function create(data: CreateBarberInput) {
  const status: BarberStatus = toPrismaStatus(data.status) ?? "open";

  return prisma.barber.create({
    data: {
      name: data.name,
      specialty: data.specialty,
      experienceYears: data.experienceYears,
      price: data.price,
      status,
      salon: {
        connect: { id: data.salonId },
      },
    },
    include: barberIncludeSalon,
  });
}

export async function update(id: number, data: UpdateBarberInput) {
  const hasFields =
    data.name !== undefined ||
    data.specialty !== undefined ||
    data.experienceYears !== undefined ||
    data.price !== undefined ||
    data.status !== undefined ||
    data.salonId !== undefined;

  if (!hasFields) {
    return null;
  }

  const status = toPrismaStatus(data.status);

  try {
    return await prisma.barber.update({
      where: { id },
      data: {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.specialty !== undefined ? { specialty: data.specialty } : {}),
        ...(data.experienceYears !== undefined
          ? { experienceYears: data.experienceYears }
          : {}),
        ...(data.price !== undefined ? { price: data.price } : {}),
        ...(status !== undefined ? { status } : {}),
        ...(data.salonId !== undefined
          ? { salon: { connect: { id: data.salonId } } }
          : {}),
      },
      include: barberIncludeSalon,
    });
  } catch (err) {
    if (isPrismaNotFound(err)) {
      return null;
    }
    throw err;
  }
}

export async function remove(id: number) {
  try {
    await prisma.barber.delete({
      where: { id },
    });
    return true;
  } catch (err) {
    if (isPrismaNotFound(err)) {
      return false;
    }
    throw err;
  }
}