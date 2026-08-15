import express from "express";

import protect from "../middleware/authMiddleware.js";
import validate from "../middleware/validateMiddleware.js";

import {
    dailyPlan,
    breakdownTask
} from "../controllers/aiController.js";

import {
    // dailyPlanSchema,
    breakdownSchema
} from "../validators/aiValidator.js";

const router = express.Router();

router.use(protect);

router.post(
    "/daily-plan",
    dailyPlan
);

router.post(
    "/breakdown",
    validate(breakdownSchema),
    breakdownTask
);

export default router;