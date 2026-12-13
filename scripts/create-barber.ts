import { createBarber } from "./barbersApi.js";

try {
  const barber = await createBarber({
    name: "Murad Mammadov",
    specialty: "fade",
    experienceYears: 4,
    price: 15,
    status: "open",
    salonId: 1,
  });

  console.log(`Created #${barber.id} ${barber.name} (${barber.status})`);
} catch (err) {
  console.error("Failed to create barber:", err);
}