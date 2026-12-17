import { Router, type IRouter } from "express";
import { rateLimit } from "../lib/guard";
import { logger } from "../lib/logger";
import { recordSiteEvent } from "../lib/ads";

/**
 * POST /api/v1/ev  { v: visitor id, k: ad link code, e: event, p: path }
 * What a website visitor did (sent with navigator.sendBeacon). Always answers 204:
 * the page never waits for it and a bad event is simply dropped.
 */
const router: IRouter = Router();

router.post("/v1/ev", rateLimit("site-ev", 600, 60 * 60 * 1000), async (req, res) => {
  const b = (req.body ?? {}) as Record<string, unknown>;
  try {
    await recordSiteEvent({ visitor: b["v"], ad: b["k"], event: b["e"], path: b["p"] });
  } catch (err) {
    logger.warn({ err }, "site event not saved");
  }
  res.status(204).end();
});

export default router;
