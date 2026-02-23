import { Request, Response } from "express";
import { User } from "../models/user.model";

let users: User[] = [
  { id: 1, name: "Oussama", email: "oussama@mail.com", age: 22 }
];

// GET all users
export const getUsers = (req: Request, res: Response): void => {
  res.json(users);
};

// GET user by id
export const getUserById = (req: Request, res: Response): void => {
  const id: number = parseInt(req.params.id as string);

  const user: User | undefined = users.find(u => u.id === id);

  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  res.json(user);
};

// POST create user
export const createUser = (req: Request, res: Response): void => {
  const newUser: User = req.body;
  users.push(newUser);

  res.status(201).json({
    message: "User created",
    user: newUser
  });
};