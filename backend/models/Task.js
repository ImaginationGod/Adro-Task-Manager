import mongoose from "mongoose";


const subtaskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 200
        },

        priority: {
            type: String,
            enum: ["low", "medium", "high"],
            default: "medium"
        },

        completed: {
            type: Boolean,
            default: false
        }
    },
    {
        _id: true
    }
);


const taskSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },


        title: {
            type: String,
            required: [
                true,
                "Task title is required"
            ],
            trim: true,
            minlength: [
                1,
                "Task title cannot be empty"
            ],
            maxlength: [
                200,
                "Task title cannot exceed 200 characters"
            ]
        },


        description: {
            type: String,
            trim: true,
            maxlength: [
                2000,
                "Description cannot exceed 2000 characters"
            ],
            default: ""
        },


        status: {
            type: String,
            enum: [
                "pending",
                "completed"
            ],
            default: "pending",
            index: true
        },


        priority: {
            type: String,
            enum: [
                "low",
                "medium",
                "high"
            ],
            default: "medium",
            index: true
        },


        category: {
            type: String,
            trim: true,
            maxlength: [
                50,
                "Category cannot exceed 50 characters"
            ],
            default: "Other"
        },


        tags: {
            type: [String],
            default: []
        },


        // AI-generated / manually selected subtasks
        subtasks: {
            type: [subtaskSchema],
            default: []
        },


        dueDate: {
            type: Date,
            default: null,
            index: true
        },


        completedAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);


taskSchema.index({
    user: 1,
    createdAt: -1
});


taskSchema.index({
    user: 1,
    status: 1
});


taskSchema.index({
    user: 1,
    dueDate: 1
});


const Task = mongoose.model(
    "Task",
    taskSchema
);


export default Task;