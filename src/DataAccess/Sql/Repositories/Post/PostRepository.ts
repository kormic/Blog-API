import * as mysql from 'mysql';
import IPostRepository from './IPostRepository';
import Post from '../../../../Domain/Models/Post/Post';
import AddPostDTO from '../../../../Domain/Dtos/Post/AddPostDTO';
import IUnitOfWork from '../../../../UnitOfWork/IUnitOfWork';
import { inject, injectable } from 'inversify';
import TYPES from '../../../../Helpers/DI/Types';

@injectable()
class PostRepository implements IPostRepository {

    constructor(@inject(TYPES.IUnitOfWork) private uow: IUnitOfWork) { }

    getPostByPostId(postId: number): Promise<Post> {
        // let sql = "SELECT * FROM posts WHERE `id` = ? limit 1";
        let sql = "SELECT p.id, p.title, p.short_body, p.body, p.likes, p.user_id, pC.Category_id AS categoryId FROM posts p LEFT JOIN Posts_Categories pC ON p.id = pC.Post_id WHERE `id` = ? limit 1";
        let inserts = [postId];
        sql = mysql.format(sql, inserts);
        return this.uow.query(sql).then(result => {
            this.uow.release();

            return <Post>result[0];
        });
    }

    getPostsByUserId(userId: number): Promise<Post[]> {
        // let sql = "SELECT * FROM posts WHERE `user_id`=?";
        // let sql = "SELECT p.id, p.title, p.short_body, p.body, p.user_id, COUNT(ul.`Like`) FROM posts p LEFT JOIN User_Likes ul ON p.id = ul.Post_id WHERE p.user_id = ? GROUP BY p.id;";
        // let sql = "SELECT p.id, p.title, p.short_body, p.body, p.user_id, COUNT(ul.`Like`) FROM posts p LEFT JOIN User_Likes ul ON p.id = ul.Post_id WHERE ul.`Like` IS TRUE GROUP BY p.id";
        // let sql = "SELECT p.id, p.title, p.short_body, p.body, p.user_id, SUM(ul.`Like`) AS likes FROM posts p LEFT JOIN User_Likes ul ON p.id = ul.Post_id GROUP BY p.id"
        // let sql = "SELECT p.id, p.title, p.short_body, p.body, p.user_id, SUM(ul.Like) As likes FROM posts p LEFT JOIN User_Likes ul ON p.id = ul.Post_id WHERE p.user_id = ? GROUP BY p.id";
        let sql =  `SELECT 
                        p.id, p.title, p.short_body, p.body, p.user_id, SUM(ul.Like) As likes, p.imageUrl, pc.Category_id As categoryId 
                    FROM posts p 
                    LEFT JOIN User_Likes ul 
                    ON p.id = ul.Post_id
                    LEFT JOIN Posts_Categories pc
                    ON pc.Post_id = p.id
                    WHERE p.user_id = ? 
                    GROUP BY p.id`;
        let inserts = [userId];
        sql = mysql.format(sql, inserts);
        return this.uow.query(sql).then(result => {
            let posts = <Post[]>result;
            
            this.uow.release();

            return posts;
        });
    }

    getAllPosts(): Promise<Post[]> {
        let sql = `SELECT 
                        p.id, p.title, p.short_body, p.body, p.user_id, SUM(ul.Like) As likes, p.createdAt, p.imageUrl, pc.Category_id As categoryId
                    FROM posts p 
                    LEFT JOIN User_Likes ul 
                    ON p.id = ul.Post_id
                    LEFT JOIN Posts_Categories pc
                    ON p.id = pc.Post_id
                    GROUP BY p.id
                    ORDER BY createdAt DESC`;
        sql = mysql.format(sql, []);
        return this.uow.query(sql).then(result => {
            let posts = <Post[]>result;

            this.uow.release();

            return posts;
        });
    }

    getPostsByCategoryId(categoryId: number, offset?: number, limit?: number): Promise<Post[]> {
        let defaultOffset = offset || 0
        let defaultLimit = limit || 6;
        
        let sql =  `SELECT 
                        p.id, p.title, p.short_body, p.body, p.user_id, SUM(ul.Like) As likes, p.createdAt, p.imageUrl, pc.Category_id As categoryId
                    FROM posts p 
                    LEFT JOIN User_Likes ul 
                    ON p.id = ul.Post_id
                    LEFT JOIN Posts_Categories pc
                    ON p.id = pc.Post_id
                    WHERE pc.Category_id = ?
                    GROUP BY p.id
                    ORDER BY createdAt DESC
                    LIMIT ?
                    OFFSET ?`;

        let inserts = [categoryId, defaultLimit, defaultOffset];
        sql = mysql.format(sql, inserts);

        return this.uow.query(sql).then(result => {
            let posts = <Post[]>result;
            this.uow.release();

            return posts;
        });
    }

    addPost(newPost: AddPostDTO): Promise<any> {
        let insertPostResult;

        return this.uow.beginTransaction() 
            .then(() => this.insertPost(newPost))
            .then(sql => this.uow.query(sql)) 
            .then((result) => { 
                insertPostResult = result 
                return this.updatePostCategories(newPost, result); 
            }) 
            .then((sqlToSetPostCategory) => this.uow.query(sqlToSetPostCategory)) 
            .then(() => this.uow.complete().then(() => {
                this.uow.release();

                return insertPostResult
            }))
            .catch((errorFromSql) => {
                this.uow.rollback().catch(error => {
                    console.log(error);
                    throw error
                });
            }) 
    }

    likePost(userId: number, postId: number, like:boolean): Promise<boolean> {
        let sql = "INSERT INTO `User_Likes` (`User_id`, `Post_id`, `Like`) values(?,?,?) ON DUPLICATE KEY UPDATE `Like` = ?";
        let inserts = [userId, postId, like, like];
        sql = mysql.format(sql, inserts);

        return this.uow.beginTransaction()
                .then(() => this.uow.query(sql))
                .then(() => this.uow.complete())
                .then((result) => {
                    this.uow.release();

                    return result
                })
                .catch(err => {
                    this.uow.rollback();
                    throw err;
                });
    }

    getIfUserLikesPostByPostId(userId: number, postId: number): Promise<boolean> {
        let sql = "SELECT `Like` FROM `User_Likes` WHERE User_id = ? AND `Post_id` = ? limit 1";
        let inserts = [userId, postId];
        sql = mysql.format(sql, inserts);

        return this.uow.query(sql)
            .then(result => {
                this.uow.release();

                if(result.length === 0 || !result[0].Like)
                    return false
                return true;
            }).catch(err => {
                throw err;
            });
    }

    getNumberOfPostLikes(postId: number): Promise<number> {
        let sql = "SELECT COUNT(*) FROM `User_Likes` WHERE Post_id = ? AND `Like` IS TRUE";
        let inserts = [postId];
        sql = mysql.format(sql, inserts);

        return this.uow.beginTransaction()
                .then(() => this.uow.query(sql))
                .then((result) => {
                    this.uow.complete();
                    this.uow.release();
                    
                    return result[0]['COUNT(*)'];
                })
                .catch(err => {
                    this.uow.rollback();
                    throw err;
                });
    }

    private insertPost(newPost: AddPostDTO): string { 
        let sql = "INSERT INTO posts (title, short_body, body, likes, user_id, createdAt, imageUrl) values(?,?,?,?,?,?,?)"; 
        let inserts = [newPost.title, newPost.short_body, newPost.body, 0, newPost.user_id, newPost.createdAt, newPost.imageUrl]; 
        sql = mysql.format(sql, inserts); 
        return sql; 
    } 
 
    private updatePostCategories(newPost, result): string { 
        let postId = result.insertId; 
 
        if(newPost.categoryId == -1){ 
            newPost.categoryId = 1; 
        } 
 
        let sqlToSetPostCategory = "INSERT INTO `Posts_Categories` (`Post_id`, `Category_id`) values(?,?) ON DUPLICATE KEY UPDATE `Category_id` = ?"; 
        let insertsNested = [postId, newPost.categoryId, newPost.categoryId]; 
        return sqlToSetPostCategory = mysql.format(sqlToSetPostCategory, insertsNested); 
    } 
}

export default PostRepository;