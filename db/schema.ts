import {
  boolean,
  doublePrecision,
  integer,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const usuarios = pgTable("usuarios", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  nombre: varchar({ length: 100 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  temaColor: varchar("tema_color", { length: 20 }).notNull().default("azul"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const notas = pgTable("notas", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  titulo: varchar({ length: 255 }).notNull(),
  contenido: text().notNull(),
  creadaEn: timestamp("creada_en", { withTimezone: true }).defaultNow().notNull(),
  archivada: boolean().notNull().default(false),
  latitud: doublePrecision(),
  longitud: doublePrecision(),
  usuarioId: integer("usuario_id")
    .notNull()
    .references(() => usuarios.id, { onDelete: "cascade" }),
});
