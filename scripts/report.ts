import type { Barber, BarberStatus } from "../src/types/barber.js";

const API_URL = "http://localhost:3000/barbers";

async function fetchBarbers(): Promise<Barber[]> {
  const res = await fetch(API_URL);
  const barbers: Barber[] = await res.json();
  return barbers;
}

function totalPrice(barbers: Barber[]): number {
  let total = 0;

  for (const barber of barbers) {
    total += barber.price;
  }

  return total;
}

function averagePrice(barbers: Barber[]): number {
  if (barbers.length === 0) {
    return 0;
  }
  return totalPrice(barbers) / barbers.length;
}

function barbersWithStatus(barbers: Barber[], status: BarberStatus): Barber[] {
  return barbers.filter((barber) => barber.status === status);
}

const barbers = await fetchBarbers();
const open = barbersWithStatus(barbers, "open");

console.log(`BarberBooking report - ${barbers.length} barbers`);
console.log(`Total Price: ${totalPrice(barbers)}`);
console.log(`Average Price: ${averagePrice(barbers).toFixed(2)} Azn`);
console.log(`Open barbers: ${open.length}`);
console.log(`Open barbers average price: ${averagePrice(open).toFixed(2)} Azn`);
console.log("");

const STATUSES: BarberStatus[] = ["open", "booked", "cancelled"];

for (const status of STATUSES) {
  console.log(`${status}: ${barbersWithStatus(barbers, status).length}`);
}