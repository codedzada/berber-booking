import { updateBarber } from "./barbersApi.js";

const updatedBarber = await updateBarber(1, { status: "booked" });

console.log(`Booked #${updatedBarber.id} ${updatedBarber.name} ${updatedBarber.status}`);