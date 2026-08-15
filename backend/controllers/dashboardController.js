import Task from "../models/Task.js";

export const getDashboardStats = async (req, res) => {
    const userId = req.user._id;

    const now = new Date();

    const [
        total,
        completed,
        pending,
        overdue,
        highPriorityPending
    ] = await Promise.all([
        Task.countDocuments({
            user: userId
        }),

        Task.countDocuments({
            user: userId,
            status: "completed"
        }),

        Task.countDocuments({
            user: userId,
            status: "pending"
        }),

        Task.countDocuments({
            user: userId,
            status: "pending",
            dueDate: {
                $lt: now
            }
        }),

        Task.countDocuments({
            user: userId,
            status: "pending",
            priority: "high"
        })
    ]);

    const completionRate =
        total === 0
            ? 0
            : Math.round((completed / total) * 100);

    const upcomingTasks = await Task.find({
        user: userId,
        status: "pending",
        dueDate: {
            $gte: now
        }
    })
        .sort({
            dueDate: 1
        })
        .limit(5);

    res.status(200).json({
        success: true,
        stats: {
            total,
            completed,
            pending,
            overdue,
            highPriorityPending,
            completionRate
        },
        upcomingTasks
    });
};