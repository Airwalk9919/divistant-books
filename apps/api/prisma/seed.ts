import bcrypt from "bcrypt";
import { prisma } from "../src/lib/prisma";

async function main() {
  const email = "admin@demo.com";
  const password = "password123";
  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { name: "Demo Admin", email, passwordHash },
  });

  const count = await prisma.book.count();
  if (count === 0) {
    await prisma.book.createMany({
      data: [
        {
          title: "Clean Code",
          author: "Robert C. Martin",
          description: "A Handbook of Agile Software Craftsmanship.",
          publishedYear: 2008,
        },
        {
          title: "The Pragmatic Programmer",
          author: "Andrew Hunt & David Thomas",
          description: "Your Journey to Mastery.",
          publishedYear: 1999,
        }
      ],
    });
  }

  console.log("✅ Seeded. Login: admin@demo.com / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
