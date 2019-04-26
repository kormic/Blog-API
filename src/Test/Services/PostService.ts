import "reflect-metadata";
//Test helpers
import * as chai from "chai";
let expect = chai.expect;

import * as mysql from 'promise-mysql';

import PostService from '../../Application.Services/Post/PostService';
import PostRepository from '../../DataAccess/Sql/Repositories/Post/PostRepository';
import Post from "../../Domain/Models/Post/Post";
import User from "../../Domain/Models/User/User";

import AddPostDTO from "../../Domain/Dtos/Post/AddPostDTO";

var pool: any;
var connection: any;
var postService: PostService;

describe.skip("Post Service", () => {
    it("should return a Promise<Post[]> correctly when calling getPostsByUserId", (done) => {
        let testPostId1 = 1;
        let testPostId2 = 2;

        let testUserId1 = 1;

        let post1 = createTestPost(testPostId1, testUserId1);
        let post2 = createTestPost(testPostId2, testUserId1);

        // let postRepository = new PostRepository(uow);
        // let postRepositoryMock = TypeMoq.Mock.ofType<PostRepository>();
        //Take a more thorough look at this
        // postRepositoryMock.setup(pRMock => pRMock.getPostsByUserId(1)).returns(() => Promise.resolve([post1, post2]));
        // userRepositoryMock.setup(uRMock => uRMock.getAll()).returns(() => Promise.resolve( Promise.resolve( [createTestUser(1), createTestUser(2)]) ));

        // postService = new PostService(postRepositoryMock.object);

        // postService.getPostsByUserId(1).then((posts: Post[]) => {
        //     postRepositoryMock.verify(uRMock => uRMock.getPostsByUserId(1), TypeMoq.Times.once());
        //     expect(posts.length).to.equal(2);
        //     expect(posts[0]).to.be.instanceOf(Post);
        //     expect(posts[1]).to.be.instanceOf(Post);
        //     expect(posts[0]).to.deep.equal(post1);
        //     expect(posts[1]).to.deep.equal(post2);
            done();
        // });
    });

    it('should return a Promise<Post[]> correctly when calling getAllPosts', (done) => {
        // let testPostId1 = 1;
        // let testPostId2 = 2;

        // let testUserId1 = 1;

        // let post1 = createTestPost(testPostId1, testUserId1);
        // let post2 = createTestPost(testPostId2, testUserId1);

        // let postRepositoryMock = TypeMoq.Mock.ofType<PostRepository>();
        // postRepositoryMock.setup(pRMock => pRMock.getAllPosts()).returns(() => Promise.resolve([post1, post2]));

        // postService = new PostService(postRepositoryMock.object);

        // postService.getAllPosts().then((posts: Post[]) => {
        //     postRepositoryMock.verify(uRMock => uRMock.getAllPosts(), TypeMoq.Times.once());
        //     expect(posts.length).to.equal(2);
        //     expect(posts[0]).to.be.instanceOf(Post);
        //     expect(posts[1]).to.be.instanceOf(Post);
        //     expect(posts[0]).to.deep.equal(post1);
        //     expect(posts[1]).to.deep.equal(post2);
            done();
        // });
    })

    it("should return a Promise<Post[]> correctly when calling getPostsByCategoryId", (done) => {
        // let testPostId1 = 1;
        // let testPostId2 = 2;

        // let testUserId1 = 1;

        // let post1 = createTestPost(testPostId1, testUserId1);
        // let post2 = createTestPost(testPostId2, testUserId1);

        // // let postRepository = new PostRepository(uow);
        // let postRepositoryMock = TypeMoq.Mock.ofType<PostRepository>();
        // //Take a more thorough look at this
        // postRepositoryMock.setup(pRMock => pRMock.getPostsByCategoryId(1, undefined, undefined)).returns(() => Promise.resolve([post1, post2]));
        // // userRepositoryMock.setup(uRMock => uRMock.getAll()).returns(() => Promise.resolve( Promise.resolve( [createTestUser(1), createTestUser(2)]) ));

        // postService = new PostService(postRepositoryMock.object);

        // postService.getPostsByCategoryId(1, undefined, undefined).then((posts: Post[]) => {
        //     postRepositoryMock.verify(uRMock => uRMock.getPostsByCategoryId(1, undefined, undefined), TypeMoq.Times.once());
        //     expect(posts.length).to.equal(2);
        //     expect(posts[0]).to.be.instanceOf(Post);
        //     expect(posts[1]).to.be.instanceOf(Post);
        //     expect(posts[0]).to.deep.equal(post1);
        //     expect(posts[1]).to.deep.equal(post2);
            done();
        // });
    });


    it("should return a Promise<any> correctly when calling addPost", (done) => {
        // let testPostId = 1;
        // let testUserId1 = 1;
        // let createdAt = new Date().toLocaleString();

        // let testAddPostDTO: AddPostDTO = {
        //     user_id: testUserId1,
        //     title: "Test Add title",
        //     short_body: "Test Add short",
        //     body: "Test Add body",
        //     createdAt: createdAt,
        //     imageUrl: 'testImageUrl', 
        //     categoryId: -1 
        // }

        // let resultFromPromise = {
        //     result: "success"
        // }

        // // let postRepository = new PostRepository(uow);
        // let postRepositoryMock = TypeMoq.Mock.ofType<PostRepository>();
        
        // postRepositoryMock.setup(pRMock => pRMock.addPost(testAddPostDTO)).returns(() => Promise.resolve(resultFromPromise));
        // postService = new PostService(postRepositoryMock.object);

        // postService.addPost(testAddPostDTO).then((result: any) => {
        //     postRepositoryMock.verify(pRMock => pRMock.addPost(TypeMoq.It.isValue(testAddPostDTO)), TypeMoq.Times.once());
        //     expect(result).to.equal(resultFromPromise);
            done();
        // });
    });

    it("should return a Promise<boolean when setting the user\s post like field", (done) => {
        // let testPostId = 1;
        // let testUserId = 1;
        // let like = true

        // let postRepositoryMock = TypeMoq.Mock.ofType<PostRepository>();

        // postRepositoryMock.setup(pMock => pMock.likePost(testUserId, testPostId, like)).returns(() => Promise.resolve(true));
        // postService = new PostService(postRepositoryMock.object);

        // postService.likePost(testUserId, testPostId, like).then(result => {
        //     postRepositoryMock.verify(pRMock => pRMock.likePost(TypeMoq.It.isValue(testUserId), TypeMoq.It.isValue(testPostId), TypeMoq.It.isValue(like)), TypeMoq.Times.once());
            done();
        // })
    });

    it("should retrun a Promise<Boolean> when getting the user\s post like status", (done) => {
        // let testPostId = 1;
        // let testUserId = 1;
        
        // let postRepositoryMock = TypeMoq.Mock.ofType<PostRepository>();

        // postRepositoryMock.setup(pMock => pMock.getIfUserLikesPostByPostId(testUserId, testPostId)).returns(() => Promise.resolve(true));
        // postService = new PostService(postRepositoryMock.object);

        // postService.getIfUserLikesPostByPostId(testUserId, testPostId).then(result => {
        //     postRepositoryMock.verify(pRMock => pRMock.getIfUserLikesPostByPostId(TypeMoq.It.isValue(testUserId), TypeMoq.It.isValue(testPostId)), TypeMoq.Times.once());
            done();
        // })
    });

    it("should retrun a Promise<number> when getting the post's likes", (done) => {
    //     let testPostId = 1;
        
    //     let postRepositoryMock = TypeMoq.Mock.ofType<PostRepository>();

    //     postRepositoryMock.setup(pMock => pMock.getNumberOfPostLikes(testPostId)).returns(() => Promise.resolve(5));
    //     postService = new PostService(postRepositoryMock.object);

    //     postService.getNumberOfPostLikes(testPostId).then(result => {
    //         postRepositoryMock.verify(pRMock => pRMock.getNumberOfPostLikes(TypeMoq.It.isValue(testPostId)), TypeMoq.Times.once());
            done();
    //     })
    });
});

function createTestPost(id: number, userId: number): Post {
    return new Post(
        id,
        "Test Post Title",
        "Test Post short body",
        "test Post body",
        id,
        userId,
        new Date().toLocaleString(),
        "testImageurl",
        1
    )
}