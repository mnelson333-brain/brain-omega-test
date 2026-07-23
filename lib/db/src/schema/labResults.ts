import { pgTable, serial, text, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const labResultsTable = pgTable("lab_results", {
  id: serial("id").primaryKey(),
  patientId: text("patient_id").notNull(),
  patientName: text("patient_name").notNull(),
  collectedAt: text("collected_at").notNull(),
  dha: real("dha").notNull(),
  epa: real("epa").notNull(),
  o3Index: real("o3_index").notNull(),
  aaEpa: real("aa_epa").notNull(),
  o6O3: real("o6_o3").notNull(),
  oleic: real("oleic").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertLabResultSchema = createInsertSchema(labResultsTable).omit({
  id: true,
  createdAt: true,
});
export type InsertLabResult = z.infer<typeof insertLabResultSchema>;
export type LabResult = typeof labResultsTable.$inferSelect;
