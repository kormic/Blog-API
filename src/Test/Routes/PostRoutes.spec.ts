import { Request, Response } from 'express';
import sinon from 'sinon';
import chai from 'chai';

const expect = chai.expect;

import { Container, injectable } from "inversify";
import TYPES from "../../Helpers/DI/Types";

import * as PostHandlers from "../../WebApi/Controllers/PostsController";
import * as TagHandlers from "../../WebApi/Controllers/TagsController";
import { PostRoute } from "../../WebApi/Routes/PostRoutes";

import IUserService from "../../Application.Services/User/IUserService";
import IPostService from "../../Application.Services/Post/IPostService";

import { PostServiceMOCK } from "../Mocks/PostServiceMock";
import { TagServiceMOCK } from "../Mocks/TagServiceMock";

import Post from "../../Domain/Models/Post/Post";
import RegisterUserDTO from "../../Domain/Dtos/User/RegisterUserDTO";
import AddPostDTO from "../../Domain/Dtos/Post/AddPostDTO";
import LikePostDTO from "../../Domain/Dtos/Post/LikePostDTO";
import ITagService from "../../Application.Services/Tag/ITagService";
import User from '../../Domain/Models/User/User';

function createTestPost(): Post {
  return new Post(
    1,
    "test post title",
    "short body test",
    "full body test",
    0,
    1,
    new Date().toLocaleString(),
    "path/to/profile/image/url",
    "testImageurl",
    1
  );
}

function createAnotherTestPost(): Post {
  return new Post(
    2,
    "test post title 2",
    "short body test 2",
    "full body test 2",
    0,
    2,
    new Date().toLocaleString(),
    "path/to/profile/image/url",
    "testImageurl",
    2
  );
}

describe('Post routes', () => {
  let postRoute: PostRoute;
  let postService: IPostService;
  let tagService: ITagService = new TagServiceMOCK();
  let container: Container;
  let request: Partial<Request>;
  let response: Partial<Response>;

  beforeEach((done) => {
    request = {} as Request;
    response = {
      send: () => ({} as Response)
    }
    container = new Container();
    container.bind<IPostService>(TYPES.IPostService).to(PostServiceMOCK);
    container.bind<ITagService>(TYPES.ITagService).to(TagServiceMOCK);

    postService = container.get(TYPES.IPostService);
    postRoute = new PostRoute(postService, tagService);
    done();
  });

  describe('success cases', () => {
    it('should return a response with success property true and msg "Post added", when adding a post succeeds', async () => {
      const testPost = createTestPost();
      const stubHandler = sinon.stub(PostHandlers, "handleAddPost").callsFake(() => {
        return Promise.resolve({ success: true, postID: testPost.id, msg: "Post added" });
      });
      const spySend = sinon.spy(response, "send");
      const execute = await postRoute.addPost(request as Request, response as Response)

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response as Response, postService)).to.be.true;
      expect(spySend.calledOnceWith({ success: true, postID: testPost.id, msg: "Post added" })).to.be.true;
    });
    it('should return a response with a key posts and as value the user\'s posts, filtered by his/her id', async () => {
      const userPosts = [createTestPost(), createAnotherTestPost()];
      const postsResponse = Post.toPostArrayResponse(userPosts);
      const stubHandler = sinon.stub(PostHandlers, "handleGetPostsByUserId").callsFake(() => {
        return Promise.resolve({ posts: postsResponse });
      });
      const spySend = sinon.spy(response, "send");
      const execute = await postRoute.getPostsByUserId(request as Request, response as Response);

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, postService)).to.be.true;
      expect(spySend.calledOnceWith({ posts: postsResponse })).to.be.true;
    });
    // it('should return a response a key posts and as value all the posts', async() => {
    //     const userPosts = [createTestPost(), createAnotherTestPost()];
    //     const postsResponse = Post.toPostArrayResponse(userPosts);
    //     const stubHandler = sinon.stub(PostHandlers, "handleGetAllPosts").callsFake(() => {
    //         return Promise.resolve({ posts: postsResponse });
    //     });
    //     const spySend = sinon.spy(response, "send");
    //     const execute = await postRoute.getAllPosts(request, response);

    //     stubHandler.restore();
    //     expect(stubHandler.calledOnceWith(request, response, postService)).to.be.true;
    //     expect(spySend.calledOnceWith({ posts: postsResponse })).to.be.true;
    // });
    it('should return a response with a key post and as value the post with the matching id', async () => {
      const testPost = createTestPost();
      const stubHandler = sinon.stub(PostHandlers, "handleGetPostByPostId").callsFake(() => {
        return Promise.resolve({ post: Post.toPostResponse(testPost) });
      });
      const spySend = sinon.spy(response, "send");
      const execute = await postRoute.getPostById(request as Request, response as Response);

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, postService)).to.be.true;
      expect(spySend.calledOnceWith({ post: Post.toPostResponse(testPost) })).to.be.true;
    });
    it('should return a response with a key posts and as value the posts filtered by a category id', async () => {
      const userPosts = [createTestPost(), createAnotherTestPost()];
      const stubHandler = sinon.stub(PostHandlers, "handleGetPostsByCategoryId").callsFake(() => {
        return Promise.resolve({ posts: Post.toPostArrayResponse(userPosts) });
      });
      const spySend = sinon.spy(response, "send");
      const execute = await postRoute.getPostByCategoryId(request as Request, response as Response);

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, postService)).to.be.true;
      expect(spySend.calledOnceWith({ posts: Post.toPostArrayResponse(userPosts) })).to.be.true;
    });
    it('should return a response with property success true and msg "Like set to true/false for post with post id {postId}", when the user\'s post like status is set', async () => {
      const likePostDTO: LikePostDTO = {
        post_id: 1,
        like: true
      }
      const stubHandler = sinon.stub(PostHandlers, "handleSetLikeRequest").callsFake(() => {
        return Promise.resolve({ success: true, msg: `Like set to ${likePostDTO.like} for post with post id ${likePostDTO.post_id}` });
      });
      const spySend = sinon.spy(response, "send");
      const execute = await postRoute.likePost(request as Request, response as Response);

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, postService)).to.be.true;
      expect(spySend.calledOnceWith({ success: true, msg: `Like set to ${likePostDTO.like} for post with post id ${likePostDTO.post_id}` })).to.be.true;
    });
    it('should return a response with property like with the user\'s post like status', async () => {
      const stubHandler = sinon.stub(PostHandlers, "handleGetPostLikeStatusRequest").callsFake(() => {
        return Promise.resolve({ like: true });
      });
      const spySend = sinon.spy(response, "send");
      const execute = await postRoute.getPostLikeStatus(request as Request, response as Response);

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, postService)).to.be.true;
      expect(spySend.calledOnceWith({ like: true })).to.be.true;
    });
    it('should return a response with property likes with the number of a post\'s likes', async () => {
      const stubHandler = sinon.stub(PostHandlers, "handleGetPostLikesRequest").callsFake(() => {
        return Promise.resolve({ likes: 50 });
      });
      const spySend = sinon.spy(response, "send");
      const execute = await postRoute.getPostLikes(request as Request, response as Response);

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, postService)).to.be.true;
      expect(spySend.calledOnceWith({ likes: 50 })).to.be.true;
    });
    it('should return a response with the id of the deleted post when deleting a post', async () => {
      const deletedPostId = 1;
      const stubHandler = sinon.stub(PostHandlers, "handleDeletePostRequest").callsFake(() => {
        return Promise.resolve({ success: true, id: deletedPostId })
      })
      const spySend = sinon.spy(response, "send");
      await postRoute.deletePostById(request as Request, response as Response);

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, postService)).to.be.true;
      expect(spySend.calledOnceWith({ success: true, id: deletedPostId })).to.be.true;
    });

    it('should return a response with a key postId and as value the post id when editing a post succeeds', async () => {
      const stubHandler = sinon.stub(PostHandlers, "handleEditPost").callsFake(() => {
        return Promise.resolve(1);
      });
      const spySend = sinon.spy(response, "send");
      await postRoute.editPostWithId(request as Request, response as Response);

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, postService)).to.be.true;
      expect(spySend.calledOnceWith({ postId: 1 })).to.be.true;
    });

    it('should return a response with a key postId and as value the post id when setting a post as user\'s favourite', async () => {
      request.body = { postId: 100 };
      request.userFromPassport = { id: 1 } as User;
      const stubHandler = sinon.stub(PostHandlers, "handleSetPostAsUserFavourite").callsFake(() => {
        return Promise.resolve({ postId: 100 });
      });
      const spySend = sinon.spy(response, "send");
      await postRoute.setPostAsUserFavourite(request as Request, response as Response);

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(100, 1, postService)).to.be.true;
      expect(spySend.calledOnceWith({ postId: 100 })).to.be.true;
    })

    it("should return a response with a key tags and as value all the available tags", async () => {
      const mockedTags = [
        { id: 1, name: "Javascipt" },
        { id: 2, name: "Typescript" },
      ];
      const stubHandler = sinon
        .stub(TagHandlers, "handleGetTags")
        .callsFake(() => {
          return Promise.resolve(mockedTags);
        });
      const spySend = sinon.spy(response, "send");
      await postRoute.getTags(request as Request, response as Response);

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, tagService)).to.be
        .true;
      expect(spySend.calledOnceWith({ tags: mockedTags })).to.be.true;
    });

  });
  describe('error cases', () => {
    it('should return a response with msg Required fields are missing and the stack trace, if fields are missing from the request', async () => {
      const stubHandler = sinon.stub(PostHandlers, "handleAddPost").throws({ message: "ErrorMessage", stack: "ErrorStackTrace" });
      const spySend = sinon.spy(response, "send");
      const execute = await postRoute.addPost(request as Request, response as Response)

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, postService)).to.be.true;
      expect(spySend.calledOnceWith({ errorMessage: "ErrorMessage", errorStackTrace: "ErrorStackTrace" })).to.be.true;
    });
    it('should return a response with msg Unable to delete post Unable to delete post when the deletion fails', async () => {
      const stubHandler = sinon.stub(PostHandlers, "handleDeletePostRequest").throws({ message: "Unable to delete post", stack: "ErrorStackTrace" });
      const spySend = sinon.spy(response, "send");
      await postRoute.deletePostById(request as Request, response as Response)

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, postService)).to.be.true;
      expect(spySend.calledOnceWith({ errorMessage: "Unable to delete post", errorStackTrace: "ErrorStackTrace" })).to.be.true;
    });
    it('should return a response with msg "Post doesn\'t exist", if the post doesn\'t exist', async () => {
      const stubHandler = sinon.stub(PostHandlers, "handleEditPost").throws({ message: "Post doesn\'t exist" });
      const spySend = sinon.spy(response, "send");

      await postRoute.editPostWithId(request as Request, response as Response);

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, postService)).to.be.true;
      expect(spySend.calledOnceWith({ errorMessage: "Post doesn\'t exist" })).to.be.true;
    });

    it('should return a response with msg "You are not authorized to edit this post', async () => {
      const stubHandler = sinon.stub(PostHandlers, "handleEditPost").throws({ message: "You are not authorized to edit this post" });
      const spySend = sinon.spy(response, "send");

      await postRoute.editPostWithId(request as Request, response as Response);

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, postService)).to.be.true;
      expect(spySend.calledOnceWith({ errorMessage: "You are not authorized to edit this post" })).to.be.true;
    });

    it('should return a response with error msg "Setting the post as favourite failed', async () => {
      request.body = { postId: 100 };
      request.userFromPassport = { id: 1 } as User;
      const stubHandler = sinon.stub(PostHandlers, "handleSetPostAsUserFavourite").throws({ message: "Setting the post as favourite failed" });
      const spySend = sinon.spy(response, "send");

      await postRoute.setPostAsUserFavourite(request as Request, response as Response);

      stubHandler.restore();
      spySend.restore();
      expect(stubHandler.calledOnceWith(100, 1, postService)).to.be.true;
      expect(spySend.calledOnceWith({ errorMessage: "Setting the post as favourite failed" })).to.be.true;
    });

    it('should return a response with msg "Something went wrong", if the handler throws an error', async () => {
      const stubHandler = sinon.stub(TagHandlers, "handleGetTags").throws();
      const spySend = sinon.spy(response, "send");

      await postRoute.getTags(request as Request, response as Response);

      stubHandler.restore();
      expect(stubHandler.calledOnceWith(request, response, tagService)).to.be
        .true;
      expect(
        spySend.calledOnceWith({
          errorMessage: "Something went wrong when retrieving tags",
        })
      ).to.be.true;
    });

  });
});
