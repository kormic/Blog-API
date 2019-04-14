import { QueryOptions, Query } from "mysql";

interface IUnitOfWork {
    beginTransaction();
    query(sql: string | Query | QueryOptions);
    rollback();
    complete();
    release();
    escape(input: any);
}

export default IUnitOfWork;