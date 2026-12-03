import { sql } from "drizzle-orm";
import { integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const requests = sqliteTable("booking_requests", {
  id: text().primaryKey(),
  createdAt: text().notNull(),
  date: text().notNull(),
  status: text().notNull().default("New"),
  price: integer().notNull(),
  details: text().notNull(),
}, (table) => [
  uniqueIndex("one_confirmation_per_night").on(table.date)
    .where(sql`${table.status} = 'Confirmed'`),
]);

export const settings = sqliteTable("booking_settings", {
  id: integer().primaryKey(),
  price: integer().notNull(),
  open: integer({ mode: "boolean" }).notNull(),
  games: text().notNull(),
});
