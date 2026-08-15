import mongoose from "mongoose";

import Task from "../models/Task.js";

const buildTaskFilter = (userId, query) => {
    const filter = {
        user: userId
    };

    if (query.status && ["pending", "completed"].includes(query.status)) {
        filter.status = query.status;
    }

    if (
        query.priority &&
        ["low", "medium", "high"].includes(query.priority)
    ) {
        filter.priority = query.priority;
    }

    if (query.category) {
        filter.category = query.category;
    }

    if (query.search) {
        filter.$or = [
            {
                title: {
                    $regex: query.search,
                    $options: "i"
                }
            },
            {
                description: {
                    $regex: query.search,
                    $options: "i"
                }
            }
        ];
    }

    if (query.overdue === "true") {
        filter.status = "pending";
        filter.dueDate = {
            $lt: new Date()
        };
    }

    return filter;
};

const getSortObject = (sort) => {
    switch (sort) {
        case "dueDate":
            return { dueDate: 1 };

        case "-dueDate":
            return { dueDate: -1 };

        case "priority":
            return { priority: 1 };

        case "-createdAt":
            return { createdAt: -1 };

        case "createdAt":
        default:
            return { createdAt: -1 };
    }
};

export const getTasks = async (req, res) => {
    const {
        page = 1,
        limit = 10,
        sort = "createdAt"
    } = req.query;

    const parsedPage = Math.max(Number(page), 1);
    const parsedLimit = Math.min(
        Math.max(Number(limit), 1),
        50
    );

    const skip = (parsedPage - 1) * parsedLimit;

    const filter = buildTaskFilter(
        req.user._id,
        req.query
    );

    const [tasks, total] = await Promise.all([
        Task.find(filter)
            .sort(getSortObject(sort))
            .skip(skip)
            .limit(parsedLimit),

        Task.countDocuments(filter)
    ]);

    res.status(200).json({
        success: true,
        tasks,
        pagination: {
            page: parsedPage,
            limit: parsedLimit,
            total,
            totalPages: Math.ceil(total / parsedLimit)
        }
    });
};

export const getTaskById = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    const task = await Task.findOne({
        _id: id,
        user: req.user._id
    });

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    res.status(200).json({
        success: true,
        task
    });
};

export const createTask = async (req, res) => {
    const task = await Task.create({
        ...req.body,
        user: req.user._id
    });

    res.status(201).json({
        success: true,
        message: "Task created successfully",
        task
    });
};

export const updateTask = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    const task = await Task.findOne({
        _id: id,
        user: req.user._id
    });

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    Object.assign(task, req.body);

    await task.save();

    res.status(200).json({
        success: true,
        message: "Task updated successfully",
        task
    });
};

export const updateTaskStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    const task = await Task.findOne({
        _id: id,
        user: req.user._id
    });

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    task.status = status;

    if (status === "completed") {
        task.completedAt = new Date();
    } else {
        task.completedAt = null;
    }

    await task.save();

    res.status(200).json({
        success: true,
        message:
            status === "completed"
                ? "Task marked as completed"
                : "Task marked as pending",
        task
    });
};

export const updateSubtaskStatus = async (req, res) => {
    const { id, subtaskId } = req.params;
    const { completed } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    if (!mongoose.Types.ObjectId.isValid(subtaskId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid subtask ID"
        });
    }

    if (typeof completed !== "boolean") {
        return res.status(400).json({
            success: false,
            message: "Completed must be a boolean"
        });
    }

    const task = await Task.findOne({
        _id: id,
        user: req.user._id
    });

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    const subtask = task.subtasks.id(subtaskId);

    if (!subtask) {
        return res.status(404).json({
            success: false,
            message: "Subtask not found"
        });
    }

    subtask.completed = completed;

    await task.save();

    res.status(200).json({
        success: true,
        message: "Subtask updated successfully",
        task
    });
};

export const deleteTask = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    const task = await Task.findOneAndDelete({
        _id: id,
        user: req.user._id
    });

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Task deleted successfully"
    });
};