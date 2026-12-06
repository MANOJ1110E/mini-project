import { Router } from "express";
import {
  clearCompletedTodos,
  createTodo,
  deleteTodo,
  getTodos,
  updateTodo,
} from "../controllers/todoController.js";

const router = Router();

router.get("/", getTodos);
router.post("/", createTodo);
router.patch("/:id", updateTodo);
router.delete("/completed", clearCompletedTodos);
router.delete("/:id", deleteTodo);

export default router;
