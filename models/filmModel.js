import db from "../clients/db.mysql.js";

export const createFilm = async ({ title, description = null, durationMin = null }) => {
  const [result] = await db.query(
    `INSERT INTO films (id, title, description, duration_min) VALUES (UUID(), ?, ?, ?)`,
    [title, description, durationMin]
  );
  return result;
};

export const findAllFilms = async () => {
  const [rows] = await db.query(
    `SELECT id, title, description, duration_min, created_at FROM films ORDER BY created_at DESC`
  );
  return rows;
};

export const findFilmById = async (filmId) => {
  const [rows] = await db.query(
    `SELECT id, title, description, duration_min, created_at FROM films WHERE id = ? LIMIT 1`,
    [filmId]
  );
  return rows[0] || null;
};