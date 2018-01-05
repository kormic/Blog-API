import * as mysql from 'promise-mysql';
import MySqlUnitOfWork from './MySqlUnitOfWork';
import IUnitOfWork from './IUnitOfWork';

var pool: any;

pool = mysql.createPool({
    connectionLimit : 10,
    host            : 'localhost',
    user            : 'komic',
    password        : 'komic@komicgr',
    database        : 'komicgr'
}); 
		
class UnitOfWorkFactory {
	static create(): Promise<IUnitOfWork> {
        return pool.getConnection()
            .then(connection => {
                return new MySqlUnitOfWork(connection);
            });
    }
}

export default UnitOfWorkFactory;