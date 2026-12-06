import pool from "../config/db.js";

const todoColumns = `
  id,
  text,
  completed,
  created_at AS "createdAt",
  updated_at AS "updatedAt"
`;

export async function findAll() {
  const result = await pool.query(
    `SELECT ${todoColumns} FROM todos ORDER BY created_at DESC`
  );
  return result.rows;
}

export async function insert(text) {
  const result = await pool.query(
    `INSERT INTO todos (text)
     VALUES ($1)
     RETURNING ${todoColumns}`,
    [text]
  );
  return result.rows[0];
}

export async function updateById(id, updates) {
  const result = await pool.query(
    `UPDATE todos
     SET completed = $1, updated_at = NOW()
     WHERE id = $2
     RETURNING ${todoColumns}`,
    [updates.completed, id]
  );
  return result.rows[0] ?? null;
}

export async function removeById(id) {
  const result = await pool.query("DELETE FROM todos WHERE id = $1", [id]);
  return result.rowCount > 0;
}

export async function removeCompleted() {
  const result = await pool.query("DELETE FROM todos WHERE completed = TRUE");
  return result.rowCount;
}