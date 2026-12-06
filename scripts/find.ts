import type { Barber } from "../src/types/barber.js";
import { listBarbers } from "./barbersApi.js";
import { Repository } from "./repository.js";

interface Service {
  readonly id: number;
  title: string;
  durationMinutes: number;
  price: number;
}

const rawId = process.argv[2];
const id = Number(rawId);

if (!rawId || Number.isNaN(id)) {
  console.error("İstifadə qaydası: npx tsx scripts/find.ts <id>");
  process.exit(1);
}

const barbers = await listBarbers();
const barberRepo = new Repository<Barber>(barbers);

const services: Service[] = [
  { id: 1, title: "Saç kəsimi", durationMinutes: 30, price: 15 },
  { id: 2, title: "Saqqal düzəlişi", durationMinutes: 20, price: 10 },
  { id: 3, title: "Kompleks (Saç + Saqqal)", durationMinutes: 45, price: 22 },
];
const serviceRepo = new Repository<Service>(services);

const foundBarber = barberRepo.findById(id);
const foundService = serviceRepo.findById(id);

console.log("Barber:", foundBarber ?? "not found");
console.log("Service:", foundService ?? "not found");