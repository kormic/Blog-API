//Test helpers
import * as TypeMoq from "typemoq";
import * as chai from "chai";
let expect = chai.expect;

//Unit Of Work
import UnitOfWorkFactory from '../../../config/unitOfWork/UnitOfWorkFactory';
import IUnitOfWork from "../../../config/unitOfWork/IUnitOfWork";
import MySqlUnitOfWork from "../../../config/unitOfWork/MySqlUnitOfWork";

//Promisifying
import * as Promise from 'bluebird';
import * as mysql from 'promise-mysql';

import PostService from '../../services/PostService';
import PostRepository from '../../repositories/PostRepository';
import Post from "../../models/domain/post";
import User from "../../models/domain/user";

// import RegisterUserDTO from "../../models/dto/RegisterUserDTO";
import { MysqlError } from 'mysql';
import AddPostDTO from "../../models/dto/AddPostDTO";

var pool: any;
var connection: any;
var postService: PostService;

describe("User Service", () => {
    beforeEach((done) => {
        pool = mysql.createPool({
            connectionLimit: 10,
            host: 'localhost',
            user: 'komic',
            password: 'komic@komicgr',
            database: 'komicgr_test'
        });

        pool.getConnection()
            .then(connection => {
                    connection = connection;
                    connection.query(mysql.format("DELETE FROM posts", [])).then(result => {
                    done();
                });
            }).catch((err:MysqlError) => {
                console.log("Failed connecting to the database. Have you started the mariadb service? Fatal: ", err.fatal);
                done();
            })
    });

    it("should return a Promise<Post[]> correctly when calling getPostsByUserId", (done) => {
        let uow: IUnitOfWork = new MySqlUnitOfWork(connection)
        

        let testPostId1 = 1;
        let testPostId2 = 2;

        let testUserId1 = 1;

        let post1 = createTestPost(testPostId1, testUserId1);
        let post2 = createTestPost(testPostId2, testUserId1);

        let postRepository = new PostRepository(uow);
        let postRepositoryMock = TypeMoq.Mock.ofType<PostRepository>();
        //Take a more thorough look at this
        postRepositoryMock.setup(pRMock => pRMock.getPostsByUserId(1)).returns(() => Promise.resolve([post1, post2]));
        // userRepositoryMock.setup(uRMock => uRMock.getAll()).returns(() => Promise.resolve( Promise.resolve( [createTestUser(1), createTestUser(2)]) ));

        postService = new PostService(postRepositoryMock.object);

        postService.getPostsByUserId(1).then((posts: Post[]) => {
            postRepositoryMock.verify(uRMock => uRMock.getPostsByUserId(1), TypeMoq.Times.once());
            expect(posts.length).to.equal(2);
            expect(posts[0]).to.be.instanceOf(Post);
            expect(posts[1]).to.be.instanceOf(Post);
            expect(posts[0]).to.deep.equal(post1);
            expect(posts[1]).to.deep.equal(post2);
            done();
        });
    });

    it("should return a Promise<any> correctly when calling addPost", (done) => {
        let uow: IUnitOfWork = new MySqlUnitOfWork(connection)

        let testPostId = 1;

        let testUserId1 = 1;

        let testAddPostDTO: AddPostDTO = {
            user_id: testUserId1,
            title: "Test Add title",
            short_body: "Test Add short",
            body: "Test Add body"
        }

        let resultFromPromise = {
            result: "success"
        }

        let postRepository = new PostRepository(uow);
        let postRepositoryMock = TypeMoq.Mock.ofType<PostRepository>();
        
        postRepositoryMock.setup(pRMock => pRMock.addPost(testAddPostDTO)).returns(() => Promise.resolve(resultFromPromise));
        postService = new PostService(postRepositoryMock.object);

        postService.addPost(testAddPostDTO).then((result: any) => {
            postRepositoryMock.verify(pRMock => pRMock.addPost(TypeMoq.It.isValue(testAddPostDTO)), TypeMoq.Times.once());
            expect(result).to.equal(resultFromPromise);
            done();
        });
    });
});

function createTestPost(id: number, userId: number): Post {
    return new Post(
        id,
        "Test Post Title",
        "Test Post short body",
        "test Post body",
        id,
        userId
    )
}