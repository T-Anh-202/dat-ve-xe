import "dotenv/config";
import bcrypt from "bcryptjs";
import { Role } from "@prisma/client";
import { createPrisma } from "./src/lib/prisma";

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;

  if (!email || !password || password.length < 12) {
    throw new Error("Thieu email hoac mat khau hop le trong .env");
  }

  const prisma = createPrisma();

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) throw new Error("Khong tim thay tai khoan admin");
    if (user.role !== Role.ADMIN) throw new Error("Tai khoan khong co quyen ADMIN");

    const passwordHash = await bcrypt.hash(password, 12);

    await prisma.user.update({
      where: { email },
      data: { passwordHash }
    });

    console.log("DA CAP NHAT MAT KHAU ADMIN THANH CONG!");
    console.log("Email:", email);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error("LOI:", error);
  process.exitCode = 1;
});
