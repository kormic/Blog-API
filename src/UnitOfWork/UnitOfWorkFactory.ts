import * as mysql from 'promise-mysql';
import IUnitOfWork from './IUnitOfWork';
import UnitOfWork from './UnitOfWork';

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
	static async create(): Promise<IUnitOfWork> {
        const uow = await pool.getConnection();
        
        return new UnitOfWork(uow);
    }
}

export default UnitOfWorkFactory;