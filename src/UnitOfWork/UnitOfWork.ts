import IUnitOfWork from './IUnitOfWork'
import { injectable } from 'inversify';
import UnitOfWorkFactory from './UnitOfWorkFactory';
import * as mysql from 'promise-mysql';
import { Query, QueryOptions } from 'mysql';

@injectable()
class UnitOfWork implements IUnitOfWork {
    private connection?: mysql.PoolConnection;

    constructor() { }
    
    async beginTransaction() {
        this.connection = await UnitOfWorkFactory.create();

        return this.connection.beginTransaction();
    }

	async query(sql: string | Query | QueryOptions) {
        if (this.connection === undefined) {
            this.connection = await UnitOfWorkFactory.create();
        }

        return this.connection.query(sql);
    }
    
    async rollback() {
        return this.connection!.rollback();
    }

	async complete() {
        return this.connection!.commit();
    }

    async release() {
        this.connection!.release();
    }
    
    async escape(input: any) {
        return this.connection!.escape(input);
    }
}

export default UnitOfWork;
