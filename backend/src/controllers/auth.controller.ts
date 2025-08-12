
import { HTTPSTATUS } from "../config/http.config";
import { Request, Response } from "express";
import { LoginDto, RegisterDto } from "../database/dto/auth.dto";
import { asyncHandlerAndValidation } from "../middlewares/withValidation.middleware";
import { loginService, registerService } from "../service/auth.service";




export const registerController = asyncHandlerAndValidation(
    RegisterDto,
    "body",
    async (req: Request, res: Response, registerDTO) => {
        const {user} = await registerService(registerDTO);

    return res.status(HTTPSTATUS.CREATED).json({
      message: "User created successfully",
      user,
    });
  }
);


export const LoginController = asyncHandlerAndValidation(
  LoginDto,
  "body",
  async(req: Request, res: Response, LoginDto) => {
    const {user, accessToken, expiresAt} = await loginService(LoginDto);
    return res.status(HTTPSTATUS.CREATED).json({
      message: "User Logged in Successfully",
      user, 
      accessToken, 
      expiresAt,
    })
  }
)





