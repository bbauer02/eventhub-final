import cors from 'cors';
import express from 'express';
import morgan from 'morgan';
import { createContainer } from './config/dependency-injection';
import { errorHandlerMiddleware } from './middlewares/error-handler.middleware';
import { jsonApiResponseMiddleware } from './middlewares/json-response.middleware';
import { createApiRoutes } from './routes';
import { logger } from './utils/logger';
import cookieParser from 'cookie-parser'
import helmet from 'helmet';

const app = express();
const container = createContainer();

app.use(cookieParser())
app.use(cors({
    origin: true,
    credentials: true,
}));
app.use(helmet())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('combined', {
    stream: {
        write: (message:string) => logger.info(message.trim())
    }
}))


app.use(jsonApiResponseMiddleware)
app.use('/', createApiRoutes(container));

app.use(errorHandlerMiddleware);

export default app;