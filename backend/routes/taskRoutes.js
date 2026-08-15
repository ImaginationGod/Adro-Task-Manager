import express from "express";

import protect from "../middleware/authMiddleware.js";
import validate from "../middleware/validateMiddleware.js";

import {
    createTaskSchema,
    updateTaskSchema,
    statusSchema
} from "../validators/taskValidator.js";

import {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    updateTaskStatus,
    updateSubtaskStatus,
    deleteTask
} from "../controllers/taskController.js";

const router = express.Router();

router.use(protect);

router.get("/", getTasks);

router.get("/:id", getTaskById);

router.post(
    "/",
    validate(createTaskSchema),
    createTask
);

router.put(
    "/:id",
    validate(updateTaskSchema),
    updateTask
);

router.patch(
    "/:id/status",
    validate(statusSchema),
    updateTaskStatus
);

router.patch(
    "/:id/subtasks/:subtaskId",
    updateSubtaskStatus
);

router.delete("/:id", deleteTask);

export default router;