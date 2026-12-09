import express from "express";

import authMiddleware from "../../middlewares/auth.middleware.js";

import {
  getDashboardAnalytics,
} from "./analytics.controller.js";

const router = express.Router();

router.get("/", authMiddleware, getDashboardAnalytics);

export default router;