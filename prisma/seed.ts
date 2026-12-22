import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const existingSalon = await prisma.salon.findFirst({
    where: { name: "Elite Barber" },
  });

  const salon =
    existingSalon ??
    (await prisma.salon.create({
      data: {
        name: "Elite Barber",
        address: "Nizami küç. 45, Bakı",
        phone: "+994501234567",
      },
    }));

  const haircut = await prisma.service.upsert({
    where: { name: "Saç kəsimi" },
    update: {},
    create: {
      name: "Saç kəsimi",
      price: 20,
    },
  });

  const beard = await prisma.service.upsert({
    where: { name: "Saqqal düzəldilməsi" },
    update: {},
    create: {
      name: "Saqqal düzəldilməsi",
      price: 15,
    },
  });

  let barber = await prisma.barber.findFirst({
    where: { name: "Kamran Əliyev", salonId: salon.id },
  });

  if (!barber) {
    barber = await prisma.barber.create({
      data: {
        salonId: salon.id,
        name: "Kamran Əliyev",
        specialty: "Classic & Fade",
        experienceYears: 5,
        price: 25,
        status: "open",
      },
    });
  }

  await prisma.barberService.upsert({
    where: {
      barberId_serviceId: {
        barberId: barber.id,
        serviceId: haircut.id,
      },
    },
    update: {},
    create: {
      barberId: barber.id,
      serviceId: haircut.id,
    },
  });

  await prisma.barberService.upsert({
    where: {
      barberId_serviceId: {
        barberId: barber.id,
        serviceId: beard.id,
      },
    },
    update: {},
    create: {
      barberId: barber.id,
      serviceId: beard.id,
    },
  });

  await prisma.user.upsert({
    where: { email: "admin@berber.az" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@berber.az",
      role: "ADMIN",
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });