import { Router } from "express";
import {
  getAllUsers,
  login,
  registerUser,
} from "../controllers/users.controller.js";

import err from "../middlewares/err.middleware.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import roleChecker from "../middlewares/role.middleware.js";

let userRouter = new Router();

userRouter.get(
  "/getUsers",
  authMiddleware,
  roleChecker(["admin"]),
  getAllUsers,
);
userRouter.post("/register", registerUser);
userRouter.get("/login", login);

userRouter.use(err);

export default userRouter;
