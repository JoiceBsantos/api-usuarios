import { pool } from "../database/connection";

export interface User {
  id?: number;
  name: string;
  email: string;
}

export const getUsers = async (): Promise<User[]> => {
  const [rows] = await pool.execute("SELECT * FROM users");
  return rows as User[];
};

export const createUser = async (user: User): Promise<void> => {
  const { name, email } = user;
  await pool.execute(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email]
  );
};

export const updateUser = async (id: number, user: User): Promise<void> => {
  const { name, email } = user;
  await pool.execute(
    "UPDATE users SET name = ?, email = ? WHERE id = ?",
    [name, email, id]
  );
};

export const deleteUser = async (id: number): Promise<void> => {
  await pool.execute("DELETE FROM users WHERE id = ?", [id]);
};
