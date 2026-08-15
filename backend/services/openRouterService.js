import { env } from "../config/env.js";

const OPENROUTER_URL =
    "https://openrouter.ai/api/v1/chat/completions";

const callOpenRouter = async ({
    systemPrompt,
    userPrompt,
    temperature = 0.3,
    maxTokens = 500,
    timeoutMs = 30000
}) => {
    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, timeoutMs);

    try {
        const response = await fetch(OPENROUTER_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${env.openRouterApiKey}`,
                "HTTP-Referer": env.openRouterSiteUrl,
                "X-Title": env.openRouterSiteName
            },

            body: JSON.stringify({
                model: env.openRouterModel,

                messages: [
                    {
                        role: "system",
                        content: systemPrompt
                    },
                    {
                        role: "user",
                        content: userPrompt
                    }
                ],

                temperature,
                max_tokens: maxTokens
            }),

            signal: controller.signal
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("OpenRouter error:", data);

            const error = new Error(
                data?.error?.message ||
                "OpenRouter request failed"
            );

            error.statusCode = response.status;

            throw error;
        }

        const content =
            data?.choices?.[0]?.message?.content;

        if (!content) {
            throw new Error(
                "OpenRouter returned an empty response"
            );
        }

        return content;

    } catch (error) {
        if (error.name === "AbortError") {
            const timeoutError = new Error(
                "AI request timed out"
            );

            timeoutError.statusCode = 504;

            throw timeoutError;
        }

        throw error;

    } finally {
        clearTimeout(timeout);
    }
};

const cleanJsonResponse = (content) => {
    let cleaned = content.trim();

    // Remove Markdown code fences
    cleaned = cleaned
        .replace(/^```(?:json)?/i, "")
        .replace(/```$/i, "")
        .trim();

    // Find the JSON object if the model added extra text
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");

    if (start !== -1 && end !== -1 && end > start) {
        cleaned = cleaned.substring(start, end + 1);
    }

    return cleaned;
};

export const generateDailyPlan = async (tasks) => {
    const systemPrompt = `
You are an intelligent task management assistant.

Your job is to analyze a user's pending tasks and create a practical daily plan.

Prioritize tasks using:
1. Due date
2. Priority
3. Urgency
4. Reasonable workload

Return ONLY valid JSON.

The JSON structure must be:

{
  "summary": "short summary",
  "prioritizedTasks": [
    {
      "taskId": "task id",
      "reason": "short explanation"
    }
  ],
  "suggestions": [
    "suggestion 1",
    "suggestion 2"
  ]
}

Do not invent task IDs.
Do not create tasks that were not provided.
`;

    const userPrompt = JSON.stringify({
        tasks
    });

    const content = await callOpenRouter({
        systemPrompt,
        userPrompt,
        temperature: 0.2,
        maxTokens: 800,
        timeoutMs: 30000
    });

    try {
        return JSON.parse(
            cleanJsonResponse(content)
        );
    } catch {
        throw new Error(
            "AI returned an invalid JSON response"
        );
    }
};

export const generateTaskBreakdown = async ({
    title,
    description
}) => {
    const systemPrompt = `
Break the given task into 3 to 6 practical subtasks.

Return ONLY a JSON object.
Do not write any text before or after the JSON.
Do not use Markdown or code fences.

Required format:

{
    "subtasks": [
        {
            "title": "short actionable title",
            "priority": "low | medium | high"
        }
    ]
}

Rules:
- Generate 3 to 6 subtasks.
- Titles must be concise and actionable.
- Do not include descriptions.
- Do not include a summary.
- Do not include markdown.
- Do not include explanations.
- Do not repeat the original task.
`;

    const userPrompt = `
Task: ${title}

Additional context:
${description || "None"}
`;

    const content = await callOpenRouter({
        systemPrompt,
        userPrompt,
        temperature: 0.2,
        maxTokens: 300,
        timeoutMs: 20000
    });

    try {
        return JSON.parse(
            cleanJsonResponse(content)
        );
    } catch {
        console.error("Invalid AI response:");
        console.error(content);
        throw new Error(
            "AI returned an invalid JSON response"
        );
    }
};