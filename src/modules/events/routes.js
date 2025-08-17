import { Router } from "express";
import Event from "./model.js";
const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const ev = await Event.create(req.body);
    req.io.emit("event:new", ev);
    res.json({ id: ev._id });
  } catch (e) { next(e); }
});

router.get("/", async (_req, res, next) => {
  try {
    const list = await Event.find().sort({ createdAt: -1 }).limit(100);
    res.json(list);
  } catch (e) { next(e); }
});

export default router;
