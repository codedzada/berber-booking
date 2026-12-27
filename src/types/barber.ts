export type BarberStatus = "open" | "booked" | "cancelled";

export interface BarberServiceItem {
  id: number;
  name: string;
  price: number;
}

export interface Barber {
  readonly id: number;
  name: string;
  specialty: string;
  experienceYears: number;
  price: number;
  status: BarberStatus;
  salonId: number;
  services?: BarberServiceItem[];
}

export interface BarberWithSalon extends Barber {
  salon: {
    id: number;
    name: string;
  };
}

export interface CreateBarberInput extends Omit<Barber, "id" | "services"> {
  serviceIds?: number[];
}

export type UpdateBarberInput = Partial<CreateBarberInput>;

export interface BarberFilter {
  specialty?: string;
  status?: string;
  maxPrice?: string | number;
  serviceId?: string | number;
}