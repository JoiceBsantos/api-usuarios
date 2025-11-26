import { Request, Response } from "express";
import * as UserModel from "../models/UserModel";

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await UserModel.getUsers();
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao buscar usuários" });
  }
};

export const addUser = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name e email são obrigatórios" });
    }

    await UserModel.createUser({ name, email });
    res.status(201).json({ message: "Usuário criado com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao criar usuário" });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name e email são obrigatórios" });
    }

    await UserModel.updateUser(Number(id), { name, email });
    res.json({ message: "Usuário atualizado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao atualizar usuário" });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await UserModel.deleteUser(Number(id));
    res.json({ message: "Usuário removido" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao deletar usuário" });
  }
};
