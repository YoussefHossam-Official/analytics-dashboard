import { Router } from "express";
import Alert from "./model.js";
import Event from "../events/model.js";
const router = Router();

router.post("/", async (req, res, next) => {
  try { const doc = await Alert.create(req.body); res.json(doc); } catch (e){ next(e); }
});

router.get("/", async (_req, res, next) => {
  try { const list = await Alert.find().sort({ createdAt: -1 }); res.json(list); } catch (e){ next(e); }
});

router.post("/evaluate", async (_req, res, next) => {
  try {
    const since = new Date(Date.now() - 60*1000);
    const count = await Event.countDocuments({ createdAt: { $gte: since } });
    const alerts = await Alert.find({ enabled: True }).catch(()=>[]);
    // basic: trigger if total events >= threshold
    const fired = [];
    for (const a of alerts) {
      if (count >= a.threshold) fired.push({ name: a.name, count });
    }
    res.json({ checked: alerts.length, fired });
  } catch (e){ next(e); }
});

export default router;
