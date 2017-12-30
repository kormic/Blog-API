import IUnitOfWork from "../../config/unitOfWork/IUnitOfWork";
import IPostRepository from "../interfaces/IPostRepository";
import * as mysql from 'mysql';
import Post from '../models/domain/post';

class PostRepository implements IPostRepository {

    private uow: IUnitOfWork;

    constructor(uow: IUnitOfWork) {
        this.uow = uow;
    }

    getPostsByUserId(userId: number): Promise<Post[]> {
        let sql = "SELECT * FROM posts WHERE user_id=?";
        let inserts = [userId];
        sql = mysql.format(sql, inserts);
        return this.uow.query(sql).then(result => {
            return <Post[]>result;
        })
    }
}

export default PostRepository;