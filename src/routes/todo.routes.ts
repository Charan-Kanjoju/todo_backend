import { Router } from "express";
import { createTodo, getTodos } from "../controllers/todo.controller";
import { protect } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", protect, createTodo);
router.get("/", protect, getTodos);

export default router;