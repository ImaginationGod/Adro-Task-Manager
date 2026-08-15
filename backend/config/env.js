import dotenv from "dotenv";

dotenv.config();

const requiredEnvVariables = [
    "MONGODB_URI",
    "JWT_SECRET",
    "CLIENT_URL",
    "OPENROUTER_API_KEY",
    "OPENROUTER_MODEL"
];

for (const variable of requiredEnvVariables) {
    if (!process.env[variable]) {
        throw new Error(`Missing required environment variable: ${variable}`);
    }
}

export const env = {
    nodeEnv: process.env.NODE_ENV || "development",

    port: Number(process.env.PORT) || 5000,

    mongodbUri: process.env.MONGODB_URI,

    jwtSecret: process.env.JWT_SECRET,

    jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",

    clientUrl: process.env.CLIENT_URL,

    openRouterApiKey: process.env.OPENROUTER_API_KEY,

    openRouterModel: process.env.OPENROUTER_MODEL,

    openRouterSiteUrl:
        process.env.OPENROUTER_SITE_URL || process.env.CLIENT_URL,

    openRouterSiteName:
        process.env.OPENROUTER_SITE_NAME || "Smart Task Management System"
};