import { Router, type IRouter } from "express";
import healthRouter from "./health";
import adminRouter from "./admin";
import reportCopyRouter from "./reportCopy";
import labResultsRouter from "./labResults";

const router: IRouter = Router();

router.use(healthRouter);
router.use(adminRouter);
router.use(reportCopyRouter);
router.use(labResultsRouter);

export default router;
