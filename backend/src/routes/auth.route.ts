import { Router } from "express";
import { LoginController, registerController } from "../controllers/auth.controller";

const authRouter = Router();

authRouter.post("/register", registerController);
authRouter.post("/login", LoginController);

export default authRouter;