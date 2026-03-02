import { Response } from "express";
import Todo from "../models/todo.model";
import { AuthRequest } from "../middlewares/auth.middleware";

export const createTodo = async (req: AuthRequest, res: Response) => {
  const todo = await Todo.create({
    title: req.body.title,
    user: req.user.id,
  });

  res.status(201).json(todo);
};

export const getTodos = async (req: AuthRequest, res: Response) => {
  if (req.user.role === "admin") {
    const todos = await Todo.find().populate("user", "email");
    return res.json(todos);
  }

  const todos = await Todo.find({ user: req.user.id });
  res.json(todos);
};