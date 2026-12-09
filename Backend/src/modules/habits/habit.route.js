import express from "express";

import authMiddleware from "../../middlewares/auth.middleware.js";

import {
  create,
  getAll,
  getOne,
  update,
  remove,
  checkIn,
  streak,
} from "./habit.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", create);
router.get("/", getAll);

router.post("/:id/check-in", checkIn);
router.get("/:id/streak", streak);

router.get("/:id", getOne);
router.patch("/:id", update);
router.delete("/:id", remove);

export default router;