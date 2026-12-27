import { prisma } from "../db/prisma.js";

function isNotFound(err: unknown): boolean {
  return (err as { code?: string })?.code === "P2025";
}

export async function findAll() {
  return prisma.salon.findMany({
    orderBy: { id: "asc" },
  });
}

export async function findById(id: number) {
  return prisma.salon.findUnique({
    where: { id },
  });
}

export async function create(data: {
  name: string;
  address: string;
  phone: string;
}) {
  return prisma.salon.create({
    data: {
      name: data.name,
      address: data.address,
      phone: data.phone,
    },
  });
}

export async function update(
  id: number,
  data: { name?: string; address?: string; phone?: string }
) {
  const hasFields =
    data.name !== undefined ||
    data.address !== undefined ||
    data.phone !== undefined;

  if (!hasFields) return null;

  try {
    return await prisma.salon.update({
      where: { id },
      data: {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.address !== undefined ? { address: data.address } : {}),
        ...(data.phone !== undefined ? { phone: data.phone } : {}),
      },
    });
  } catch (err) {
    if (isNotFound(err)) return null;
    throw err;
  }
}

export async function remove(id: number) {
  try {
    await prisma.salon.delete({ where: { id } });
    return true;
  } catch (err) {
    if (isNotFound(err)) return false;
    throw err;
  }
}