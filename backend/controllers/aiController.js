import Task from "../models/Task.js";

import {
    generateDailyPlan,
    generateTaskBreakdown
} from "../services/openRouterService.js";

export const dailyPlan = async (req, res) => {
    const tasks = await Task.find({
        user: req.user._id,
        status: "pending"
    })
        .sort({
            dueDate: 1,
            createdAt: -1
        })
        .limit(50)
        .lean();

    if (tasks.length === 0) {
        return res.status(400).json({
            success: false,
            message: "You don't have any pending tasks"
        });
    }

    const aiTasks = tasks.map((task) => ({
        id: task._id.toString(),
        title: task.title,
        description: task.description,
        priority: task.priority,
        category: task.category,
        dueDate: task.dueDate
            ? task.dueDate.toISOString()
            : null,
        status: task.status
    }));

    const result = await generateDailyPlan(aiTasks);

    res.status(200).json({
        success: true,
        data: result
    });
};

export const breakdownTask = async (req, res) => {
    const { title, description } = req.body;

    const result = await generateTaskBreakdown({
        title,
        description
    });

    const subtasks = result.subtasks.map((subtask) => ({
        title: subtask.title,
        priority: subtask.priority,
        completed: false
    }));

    res.status(200).json({
        success: true,
        data: {
            subtasks
        }
    });
};