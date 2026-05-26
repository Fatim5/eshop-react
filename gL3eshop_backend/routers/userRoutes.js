import express from "express";
import UserController from "../controllers/UserController.js";

const userRouter = express.Router();

const userController = new UserController();

userRouter.post("/signup", userController.signup);

userRouter.post("/signin", userController.signin);

userRouter.get("/signout", userController.signout);

userRouter.post("/forgotPassword", userController.forgotPassword);

userRouter.get("/user/:id", userController.getUser);

userRouter.put("/user/:id", userController.updateUser);

export default userRouter;