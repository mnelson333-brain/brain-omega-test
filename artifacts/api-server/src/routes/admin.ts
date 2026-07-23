import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import { timingSafeEqual } from "node:crypto";
import { AdminLoginBody, AdminMeResponse } from "@workspace/api-zod";

const router: IRouter = Router();

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.session?.admin === true) {
    next();
    return;
  }
  res.status(401).json({ error: "Not logged in" });
}

router.post("/admin/login", (req, res) => {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) {
    res.status(500).json({ error: "Admin credentials are not configured" });
    return;
  }
  const body = AdminLoginBody.parse(req.body);
  const emailOk = safeEqual(body.email.trim().toLowerCase(), adminEmail.trim().toLowerCase());
  const passwordOk = safeEqual(body.password, adminPassword);
  if (!emailOk || !passwordOk) {
    res.status(401).json({ error: "Invalid email or password" });
    return;
  }
  if (req.session) req.session.admin = true;
  res.json(AdminMeResponse.parse({ loggedIn: true }));
});

router.post("/admin/logout", (req, res) => {
  if (req.session) req.session.admin = false;
  res.json(AdminMeResponse.parse({ loggedIn: false }));
});

router.get("/admin/me", (req, res) => {
  res.json(AdminMeResponse.parse({ loggedIn: req.session?.admin === true }));
});

export default router;
