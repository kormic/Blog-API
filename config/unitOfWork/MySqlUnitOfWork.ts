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
        this.connection.rollback();
    }

	complete() {
        this.connection.commit();
	}
}

export default MySqlUnitOfWork;
