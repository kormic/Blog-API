import * as mysql from 'mysql';
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';

class UserRepository {
    private uow: IUnitOfWork;

    constructor(uow: IUnitOfWork) {
        this.uow = uow;
    }

    getAll(): Promise<any> {
        let sql = "SELECT * FROM users";
        var inserts = [];
        sql = mysql.format(sql, inserts);

        return this.uow.query(sql).then(result => {
            return result;
        });
    }
}

export default UserRepository;