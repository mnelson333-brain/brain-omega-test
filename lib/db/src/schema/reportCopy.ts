import { pgTable, text } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const reportCopyTable = pgTable("report_copy", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});

export const insertReportCopySchema = createInsertSchema(reportCopyTable);
export type InsertReportCopy = z.infer<typeof insertReportCopySchema>;
export type ReportCopy = typeof reportCopyTable.$inferSelect;
