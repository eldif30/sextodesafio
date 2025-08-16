import { pool } from '../database/connection.js';

export const userModel = {
  async findByEmail(email) {
    const { rows } = await pool.query(
      'SELECT * FROM usuarios WHERE email = $1',
      [email]
    );
    return rows[0] || null;
  },

  async create({ email, password, rol, lenguage }) {
    const { rows } = await pool.query(
      `INSERT INTO usuarios (email, password, rol, lenguage)
       VALUES ($1, $2, $3, $4)
       RETURNING id, email, rol, lenguage`,
      [email, password, rol ?? null, lenguage ?? null]
    );
    return rows[0];
  },
};
