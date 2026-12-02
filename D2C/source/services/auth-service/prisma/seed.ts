// Creates the store owner's admin account from the values in .env.
// Safe to run again: an existing account keeps its password.
import bcrypt from "bcryptjs";
import { db } from "../src/db";

async function main() {
  const name = process.env.ADMIN_NAME;
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!name || !email || !password) throw new Error("Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in .env");

  await db.admin.upsert({
    where: { email },
    update: {},
    create: { name, email, passwordHash: await bcrypt.hash(password, 10) },
  });
  console.log(`Admin ready: ${email}`);
}

main().finally(() => db.$disconnect());
