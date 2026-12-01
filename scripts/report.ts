import type { Barber } from "../src/types/barber.js"

const API_URL = "http://localhost:3000/barbers"

async function fetchBarbers(): Promise<Barber[]> {
  const res = await fetch(API_URL)
  const barbers: Barber[] = await res.json()
  return barbers
}

function totalPrice(barbers: Barber[]): number {
  let total = 0

  for (const barber of barbers) {
    total += barber.price
  }

  return total
}

function averagePrice(barbers: Barber[]): number {
  if (barbers.length === 0) {
    return 0
  }
  return totalPrice(barbers) / barbers.length
}

function openBarbers(barbers: Barber[]): Barber[] {
  return barbers.filter((barber) => barber.status === "open")
}

const barbers = await fetchBarbers()
const available = openBarbers(barbers)

console.log(`BarberBooking report - ${barbers.length} barbers`)
console.log(`Total Price: ${totalPrice(barbers)}`)
console.log(`Average Price: ${averagePrice(barbers).toFixed(2)} Azn`)
console.log(`Open barbers: ${available.length}`)
console.log(`Open barbers average price: ${averagePrice(available).toFixed(2)} Azn`)