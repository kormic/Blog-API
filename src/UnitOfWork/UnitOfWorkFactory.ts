import * as mysql from "promise-mysql";

// TODO: Move this to a file. It exists also in DI.ts
const pool: mysql.Pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

class UnitOfWorkFactory {
  static async create(): Promise<mysql.PoolConnection> {
    try {
      const poolConnection = await pool.getConnection();
      return poolConnection;
    } catch (err) {
      throw err;
    }
  }
}

export default UnitOfWorkFactory;
