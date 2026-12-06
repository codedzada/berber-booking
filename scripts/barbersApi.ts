import type { Barber, CreateBarberInput, UpdateBarberInput } from "../src/types/barber.js";

const API_URL = "http://localhost:3000";

async function request<T>(method: string, path: string, body?: object): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    throw new Error(`${method} ${path} -> ${res.status}: ${await res.text()}`);
  }

  const data: T = await res.json();
  return data;
}

export async function listBarbers(): Promise<Barber[]> {
  return request<Barber[]>("GET", "/barbers");
}

export async function createBarber(input: CreateBarberInput): Promise<Barber> {
  return request<Barber>("POST", "/barbers", input);
}

export async function createOpenBarber(
  input: Omit<CreateBarberInput, "status">
): Promise<Barber> {
  return createBarber({
    ...input,
    status: "open",
  });
}

export async function updateBarber(
  id: number,
  changes: UpdateBarberInput
): Promise<Barber> {
  return request<Barber>("PATCH", `/barbers/${id}`, changes);
}