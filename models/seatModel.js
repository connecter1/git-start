import db from "../clients/db.mysql.js";

export const findAllSeatsWithAvailability = async (f) => {
  const [rows] = await db.query(
    `
    SELECT
      s.id,
      s.row_no,
      s.seat_no,
      s.is_active,
      CASE WHEN r.seat_id IS NULL THEN 1 ELSE 0 END AS is_available
    FROM seats s
    LEFT JOIN reservations r
      ON r.seat_id = s.id AND r.film_id = ?
    WHERE s.is_active = 1
    ORDER BY s.row_no, s.seat_no;
    `,
    [f]
  );

  return rows;
};

export const findSeatWithAvailabilityById = async (seatId, f) => {
  const [rows] = await db.query(
    `
    SELECT
      s.id,
      s.row_no,
      s.seat_no,
      s.is_active,
      CASE WHEN r.seat_id IS NULL THEN 1 ELSE 0 END AS is_available
    FROM seats s
    LEFT JOIN reservations r
      ON r.seat_id = s.id AND r.film_id = ?
    WHERE s.id = ?
    LIMIT 1;
    `,
    [f, seatId]
  );

  return rows[0] || null;
};

export const createReservation = async (userId, f, seatId) => {
  const [result] = await db.query(
    `
    INSERT INTO reservations (id, user_id, film_id, seat_id)
    SELECT UUID(), ?, ?, s.id
    FROM seats s
    WHERE s.id = ? AND s.is_active = 1;
    `,
    [userId, f, seatId]
  );

  return result;
};

export const findReservationHistory = async ({ limit = 50, f = null }) => {
  limit = Number(limit);
  const params = [];
  let where = "";

  if (f) {
    where = "WHERE r.film_id = ?";
    params.push(f);
  }
  params.push(limit);

  const [rows] = await db.query(
    `
    SELECT
      r.id,
      r.user_id,
      r.film_id,
      r.seat_id,
      r.created_at,
      u.username,
      s.row_no,
      s.seat_no,
      f.title AS film_title
    FROM reservations r
    JOIN users u ON u.id = r.user_id
    JOIN seats s ON s.id = r.seat_id
    JOIN films f ON f.id = r.film_id
    ${where}
    ORDER BY r.created_at DESC
    LIMIT ?;
    `,
    params
  );

  return rows;
};