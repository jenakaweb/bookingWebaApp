import "dotenv/config";
import "./config/passport.config"
import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import { config } from './config/app.config';
import { HTTPSTATUS } from "./config/http.config";
import { errorHandler } from "./middlewares/errorHandler.middleware";
import { asyncHandler } from "./middlewares/asyncHandler.middleware";
import { BadRequestException } from "./utils/app-error";
import passport, { initialize } from "passport";
import { initializeDatabase } from "./database/database";
import { auth } from "googleapis/build/src/apis/abusiveexperiencereport";
import authRouter from "./routes/auth.route";
import eventRoutes from "./routes/event.routes";

const app = express();
const BASE_PATH = config.BASE_PATH;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: config.FRONTEND_ORIGIN,
    credentials: true,
}));


app.use(passport.initialize());

app.get("/", 
    asyncHandler(async(req: Request, res: Response, next: NextFunction) => {
        throw new BadRequestException("throwing async error");
        res.status(HTTPSTATUS.OK).json({
            message: "Welcome to the Booking API",
        });
    })
);

app.use(`${BASE_PATH}/auth`, authRouter);
app.use(`${BASE_PATH}/event`, eventRoutes);


app.use(errorHandler)

app.listen(config.PORT, async () => {
    await initializeDatabase();
    console.log(`Server is running on port ${config.PORT} 
        in ${config.NODE_ENV} mode`);
});

