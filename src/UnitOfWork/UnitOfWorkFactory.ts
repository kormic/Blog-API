import * as mysql from 'promise-mysql';
import * as webconfig from '../config.json';

const pool: mysql.Pool = mysql.createPool({
    host            : webconfig.db.host, 
    user            : webconfig.db.user, 
    password        : webconfig.db.password, 
    database        : webconfig.db.database
});

class UnitOfWorkFactory {
	static async create(): Promise<mysql.PoolConnection> {
        try {
            const poolConnection = await pool.getConnection();
            return poolConnection;
        } catch(err) {
            throw err;
        }
    }
}

export default UnitOfWorkFactory;