// api endpoints
import express from "express";
import { getRoutes, getStops, getCrowdInfo } from "../controllers/route.controller.js";

const router = express.Router();

router.get("/routes", getRoutes);
router.get("/stops/:routeId", getStops);
router.get("/crowd/:stopId", getCrowdInfo);

export default router;
