import { ErrorRequestHandler } from 'express';
import { HTTPSTATUS } from '../config/http.config';
import { AppError } from '../utils/app-error';

export const errorHandler:ErrorRequestHandler = (error, req, res, next)
: any => {
    console.log(`Error occurred: ${req.path}`, error);

    if(error instanceof SyntaxError){
        return res.status(HTTPSTATUS.BAD_REQUEST).json({
            message: "Invalid JSON format. please check your request body.",})
    }

    if(error instanceof AppError){
         return res.status(error.statusCode).json({
            message: error.message,
            error: error.errorCode || "An unexpected error occurred"})
    }
    return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
    message: "internal server error",
    error: error.message || "An unexpected error occurred"

});
};