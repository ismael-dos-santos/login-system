import { drizzle } from "drizzle-orm/node-postgres";
import { relations } from "../../app/db/schema";

export const db = drizzle(process.env.DATABASE_URL as string, { relations });