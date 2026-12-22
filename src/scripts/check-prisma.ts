import { prisma } from "../lib/prisma.js";

async function main() {
  const openBarbers = await prisma.barber.findMany({
    where: {
      status: "open",
    },
    select: {
      id: true,
      name: true,
      specialty: true,
      price: true,
      createdAt: true,
    },
  });

  console.log(openBarbers);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });