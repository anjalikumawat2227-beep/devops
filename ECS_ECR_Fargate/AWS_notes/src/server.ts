import { once } from "node:events";
import { app } from "./app.js";
import { connectDatabase, disconnectDatabase } from "./config/db.js";
import { ENV } from "./config/env.js";
import { logger } from "./utils/logger.js";

try {
    await connectDatabase();
    logger.info("Connected to MongoDB");

    await once(app.listen(ENV.PORT), "listening");
    logger.info(`Notes API listening on port ${ENV.PORT}`);
} catch (error) {
    logger.error(`Server failed to start: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
    await disconnectDatabase();
}