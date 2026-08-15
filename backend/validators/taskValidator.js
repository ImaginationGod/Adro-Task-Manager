import { z } from "zod";


const taskFields = {

    title: z
        .string()
        .trim()
        .min(
            1,
            "Task title is required"
        )
        .max(
            200,
            "Task title cannot exceed 200 characters"
        ),


    description: z
        .string()
        .trim()
        .max(
            2000,
            "Description cannot exceed 2000 characters"
        )
        .optional()
        .default(""),


    priority: z
        .enum([
            "low",
            "medium",
            "high"
        ])
        .default("medium"),


    category: z
        .string()
        .trim()
        .max(
            50,
            "Category cannot exceed 50 characters"
        )
        .optional()
        .default("Other"),


    tags: z
        .array(
            z
                .string()
                .trim()
                .min(1)
                .max(30)
        )
        .max(
            10,
            "Maximum 10 tags are allowed"
        )
        .optional()
        .default([]),


    dueDate: z
        .string()
        .datetime({
            offset: true
        })
        .nullable()
        .optional()
        .default(null),


    subtasks: z
        .array(
            z.object({

                title: z
                    .string()
                    .trim()
                    .min(
                        1,
                        "Subtask title is required"
                    )
                    .max(
                        200,
                        "Subtask title cannot exceed 200 characters"
                    ),


                priority: z
                    .enum([
                        "low",
                        "medium",
                        "high"
                    ])
                    .default("medium"),


                completed: z
                    .boolean()
                    .default(false)

            })
        )
        .max(
            50,
            "Maximum 50 subtasks are allowed"
        )
        .optional()
        .default([])
};


export const createTaskSchema =
    z.object(taskFields);


export const updateTaskSchema =
    z.object({

        title:
            taskFields.title.optional(),

        description:
            taskFields.description.optional(),

        priority:
            taskFields.priority.optional(),

        category:
            taskFields.category.optional(),

        tags:
            taskFields.tags.optional(),

        subtasks:
            taskFields.subtasks.optional(),

        dueDate:
            taskFields.dueDate.optional()

    });


export const statusSchema =
    z.object({

        status: z.enum([
            "pending",
            "completed"
        ])

    });