import { createOpenBarber } from "./barbersApi.js";

const barber = await createOpenBarber({
  name: "Murad Mammadov",
  specialty: "fade",
  experienceYears: 4,
  price: 15,
  salonId: 1,
})

console.log(`Open #${barber.id} ${barber.name} ${barber.status}`)