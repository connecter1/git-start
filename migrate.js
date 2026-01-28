import pool from "./clients/db.mysql.js";

(async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id CHAR(36) PRIMARY KEY,
        username VARCHAR(50) NOT NULL,
        email VARCHAR(100) NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS seats (
        id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
        row_no INT UNSIGNED NOT NULL,
        seat_no INT UNSIGNED NOT NULL,
        is_active TINYINT(1) NOT NULL DEFAULT 1,
        UNIQUE KEY uq_seat (row_no, seat_no)
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS films (
        id CHAR(36) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT NULL,
        duration_min INT UNSIGNED NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS reservations (
        id CHAR(36) PRIMARY KEY,
        user_id CHAR(36) NOT NULL,
        film_id CHAR(36) NOT NULL,
        seat_id BIGINT UNSIGNED NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY uq_res_film_seat (film_id, seat_id),

        KEY idx_res_user (user_id),
        KEY idx_res_film (film_id),

        CONSTRAINT fk_res_user
          FOREIGN KEY (user_id) REFERENCES users(id)
          ON DELETE CASCADE ON UPDATE CASCADE,

        CONSTRAINT fk_res_film
          FOREIGN KEY (film_id) REFERENCES films(id)
          ON DELETE RESTRICT ON UPDATE CASCADE,

        CONSTRAINT fk_res_seat
          FOREIGN KEY (seat_id) REFERENCES seats(id)
          ON DELETE RESTRICT ON UPDATE CASCADE
      );
    `);

    console.log("Tables created successfully!");
  } catch (err) {
    console.error("Error creating tables:", err);
  } finally {
    console.log("Process finished");
  }
})();