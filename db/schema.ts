import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const cards = sqliteTable("cards", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  text: text("text").notNull(),
  translations: text("translations", { mode: "json" })
    .notNull()
    .$type<string[]>(),
  examples: text("examples", { mode: "json" }).notNull().$type<string[]>(),
  examples_translations: text("examples_translations", { mode: "json" })
    .notNull()
    .$type<string[]>(),
  createdAt: integer("createdAt", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export type Card = typeof cards.$inferSelect;
