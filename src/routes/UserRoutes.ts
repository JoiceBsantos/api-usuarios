import { Router } from "express";
import * as UserController from "../controllers/UserController";

const router = Router();

router.get("/users", UserController.getAllUsers);
router.post("/users", UserController.addUser);
router.put("/users/:id", UserController.updateUser);
router.delete("/users/:id", UserController.deleteUser);

export default router;
