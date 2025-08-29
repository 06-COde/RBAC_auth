
import { Router } from "express";
import {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  deleteUser,
} from "../controllers/user.controller.js";
import { authenticateUser } from "../middlewares/userMiddleware.js";


const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", authenticateUser, getUserProfile);
router.put("/me", authenticateUser, updateUserProfile);
router.delete("/me", authenticateUser, deleteUser);

export default router;
