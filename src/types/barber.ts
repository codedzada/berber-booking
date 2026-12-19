export type BarberStatus = "open" | "booked" | "cancelled";

export interface Barber {
  readonly id: number;
  name: string;
  specialty: string;
  experienceYears: number;
  price: number;
  status: BarberStatus;
  salonId: number
}

export interface BarberWithSalon extends Barber {
  salon: {
    id: number;
    name: string;
  };
}


export type CreateBarberInput = Omit<Barber, "id">;

export type UpdateBarberInput = Partial<CreateBarberInput>;

export interface BarberFilter {
  specialty?: string;
  status?: string;
  maxPrice?: string;
}