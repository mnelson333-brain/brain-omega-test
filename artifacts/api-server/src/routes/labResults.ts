import { Router, type IRouter } from "express";
import type { Request, Response, NextFunction } from "express";
import { timingSafeEqual } from "node:crypto";
import { asc, eq } from "drizzle-orm";
import { db, labResultsTable } from "@workspace/db";
import {
  CreateLabResultBody,
  ListLabResultsResponse,
} from "@workspace/api-zod";

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

function requireLabAuth(req: Request, res: Response, next: NextFunction) {
  if (req.session?.admin === true) {
    next();
    return;
  }
  const apiKey = process.env.LAB_API_KEY;
  const provided = req.get("x-api-key");
  if (apiKey && provided && safeEqual(provided, apiKey)) {
    next();
    return;
  }
  res.status(401).json({ error: "Missing or invalid API key" });
}

const router: IRouter = Router();

router.get("/lab-results", requireLabAuth, async (req, res, next) => {
  try {
    const patientId = String(req.query.patientId ?? "");
    if (!patientId) {
      res.status(400).json({ error: "patientId is required" });
      return;
    }
    const rows = await db
      .select()
      .from(labResultsTable)
      .where(eq(labResultsTable.patientId, patientId))
      .orderBy(asc(labResultsTable.collectedAt));
    res.json(
      ListLabResultsResponse.parse(
        rows.map(({ createdAt: _createdAt, ...r }) => r),
      ),
    );
  } catch (err) {
    next(err);
  }
});

router.post("/lab-results", requireLabAuth, async (req, res, next) => {
  try {
    const body = CreateLabResultBody.parse(req.body);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(body.collectedAt)) {
      res.status(400).json({ error: "collectedAt must be YYYY-MM-DD" });
      return;
    }
    const [row] = await db.insert(labResultsTable).values(body).returning();
    const { createdAt: _createdAt, ...result } = row;
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
