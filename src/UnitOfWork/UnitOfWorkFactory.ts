import * as mysql from 'promise-mysql';

const pool: mysql.Pool = mysql.createPool({
    host            : 'localhost', 
    user            : 'komic', 
    password        : 'komic@komicgr', 
    database        : 'komicgr'
}); 

//Live DB
// {
//     host            : 'db35.grserver.gr', 
//     user            : 'chisa_komicgr', 
//     password        : 'Komic@komicgr1!', 
//     database        : 'chisao83_komicgr' 
// }

class UnitOfWorkFactory {
	static async create(): Promise<mysql.PoolConnection> {
        const poolConnection = await pool.getConnection();
        
        return poolConnection;
    }
}

export default UnitOfWorkFactory;