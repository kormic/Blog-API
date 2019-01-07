import IUnitOfWork from './IUnitOfWork'

class MySqlUnitOfWork implements IUnitOfWork {
    private connection: any;

	constructor(connection) {
		this.connection = connection;
    }
    
    beginTransaction() {
        return this.connection.beginTransaction();
    }

	query(sql) {
		return this.connection.query(sql);
    }
    
    rollback() {
        return this.connection.rollback();
    }

	complete() {
        return this.connection.commit();
    }
    
    escape(input) {
        return this.connection.escape(input);
    }
}

export default MySqlUnitOfWork;
