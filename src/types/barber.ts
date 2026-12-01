export type BarberStatus = 'open' | 'booked' | 'cancelled';

export type Barber = {
  id: number;
  name: string;
  specialty: string;
  experienceYears: number;
  price: number;
  status: BarberStatus;
};