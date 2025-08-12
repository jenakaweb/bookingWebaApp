import { HTTPSTATUS } from "../config/http.config";
import { Request, Response } from "express";
import { asyncHandlerAndValidation } from "../middlewares/withValidation.middleware";
import { CreateEventDto } from "../database/dto/event.dto";
import { createEventService, getUserEventService } from "../service/event.service";
import { asyncHandler } from "../middlewares/asyncHandler.middleware";



export const createEventController = asyncHandlerAndValidation(CreateEventDto, "body", 
    async (
    req: Request,
    res: Response,
    createEventDto
) => {
    const userId = req.user?.id as string;

    const event = await createEventService(userId, createEventDto);
    return res.status(HTTPSTATUS.CREATED).json({
        message: "Event created successfully",
        event,
    });
});

export const getUserEventController = asyncHandler(
    async(req: Request, res: Response) => {
        const userId = req.user?.id as string;
        const {events, username} = await getUserEventService(userId);
        return res.status(HTTPSTATUS.CREATED).json({
        message: "User event fetched successfully",
        data: {
            events,
            username,
        },
    });
    }
)