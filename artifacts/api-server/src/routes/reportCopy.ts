import { Router, type IRouter } from "express";
import { db, reportCopyTable } from "@workspace/db";
import {
  ListReportCopyResponse,
  UpdateReportCopyBody,
  UpdateReportCopyResponse,
} from "@workspace/api-zod";
import { requireAdmin } from "./admin";

const ALLOWED_KEYS = new Set([
  "score.headline",
  "score.summary",
  "synthesis.quote",
  "synthesis.body",
  ...["boi", "dha", "epa", "o3index", "aaepa", "o6o3", "oleic"].flatMap(
    (m) => [`marker.${m}.desc`, `marker.${m}.interp`, `marker.${m}.tip`],
  ),
  "action.diet",
  "action.supplement",
  "action.retest",
]);

const MAX_VALUE_LENGTH = 2000;

const router: IRouter = Router();

router.get("/report-copy", async (_req, res, next) => {
  try {
    const rows = await db.select().from(reportCopyTable);
    res.json(ListReportCopyResponse.parse(rows));
  } catch (err) {
    next(err);
  }
});

router.put("/report-copy/:key", requireAdmin, async (req, res, next) => {
  try {
    const key = String(req.params.key);
    if (!ALLOWED_KEYS.has(key)) {
      res.status(400).json({ error: "Unknown copy key" });
      return;
    }
    const body = UpdateReportCopyBody.parse(req.body);
    if (body.value.length > MAX_VALUE_LENGTH) {
      res.status(400).json({ error: "Value too long" });
      return;
    }
    const [row] = await db
      .insert(reportCopyTable)
      .values({ key, value: body.value })
      .onConflictDoUpdate({
        target: reportCopyTable.key,
        set: { value: body.value },
      })
      .returning();
    res.json(UpdateReportCopyResponse.parse(row));
  } catch (err) {
    next(err);
  }
});

export default router;
