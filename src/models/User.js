const pool = require('../config/database');

class User {
  static async createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        username VARCHAR(100) UNIQUE NOT NULL,
        is_verified BOOLEAN DEFAULT false,
        verification_token VARCHAR(255),
        reset_token VARCHAR(255),
        reset_token_expiry TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      
      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
      CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
    `;
    await pool.query(query);
  }

  static async create({ email, password, username, verificationToken }) {
    const query = `
      INSERT INTO users (email, password, username, verification_token)
      VALUES ($1, $2, $3, $4)
      RETURNING id, email, username, is_verified, created_at
    `;
    const result = await pool.query(query, [email, password, username, verificationToken]);
    return result.rows[0];
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await pool.query(query, [email]);
    return result.rows[0];
  }

  static async findById(id) {
    const query = 'SELECT id, email, username, is_verified, created_at FROM users WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async verifyEmail(token) {
    const query = `
      UPDATE users 
      SET is_verified = true, verification_token = NULL, updated_at = CURRENT_TIMESTAMP
      WHERE verification_token = $1
      RETURNING id, email, username, is_verified
    `;
    const result = await pool.query(query, [token]);
    return result.rows[0];
  }

  static async setResetToken(email, token, expiry) {
    const query = `
      UPDATE users 
      SET reset_token = $1, reset_token_expiry = $2, updated_at = CURRENT_TIMESTAMP
      WHERE email = $3
      RETURNING id, email
    `;
    const result = await pool.query(query, [token, expiry, email]);
    return result.rows[0];
  }

  static async resetPassword(token, newPassword) {
    const query = `
      UPDATE users 
      SET password = $1, reset_token = NULL, reset_token_expiry = NULL, updated_at = CURRENT_TIMESTAMP
      WHERE reset_token = $2 AND reset_token_expiry > NOW()
      RETURNING id, email, username
    `;
    const result = await pool.query(query, [newPassword, token]);
    return result.rows[0];
  }
}

module.exports = User;