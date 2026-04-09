import app from "./main";
import { logger } from "./utils/logger";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    app.listen(PORT, () => {
        logger.info(`✅ Server is running on port ${PORT}`);
    });
}

startServer();