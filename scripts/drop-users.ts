import { sql } from "drizzle-orm";
import { db } from "@/db";

async function main() {
  await db.execute(sql`DROP TABLE "users"`);
  console.log("Users table dropped!");
}

main();
