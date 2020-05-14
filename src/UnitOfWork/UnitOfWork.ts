import IUnitOfWork from './IUnitOfWork'
import { injectable, inject } from 'inversify';
import * as mysql from 'promise-mysql';
import { Query, QueryOptions } from 'mysql';
import TYPES from '../Helpers/DI/Types';

@injectable()
class UnitOfWork implements IUnitOfWork {
    private connection?: mysql.PoolConnection;

    constructor(@inject(TYPES.Pool) private pool: mysql.Pool) { }
    
    async beginTransaction() {
        this.connection = await this.pool.getConnection();

        return this.connection.beginTransaction();
    }

	async query(sql: string | Query | QueryOptions) {
        return this.pool.query(sql);
    }
    
    async rollback() {
        this.connection!.release();
        return this.connection!.rollback();
    }

	async complete(): Promise<void> {
        const complete = await this.connection!.commit();

        return this.release();
    }

    async release() {
        try {
            this.connection!.release();
        } catch (error) {
            console.log(error);
        }
    }
    
    async escape(input: any) {
        return this.connection!.escape(input);
    }
}

export default UnitOfWork;
