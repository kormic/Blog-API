import { Response } from 'express';
import { Container } from 'inversify';

import TYPES from '../../Helpers/DI/Types';
import * as TagHandlers from '../../WebApi/Controllers/TagsController/GetTagsRequestHandler';
import { PostRoute } from '../../WebApi/Routes/v1/PostRoutes';
import * as ErrorHandler from '../../WebApi/Routes/v1/utils';
import IPostService from '../../Application.Services/Post/IPostService';
import { PostServiceMOCK } from '../Mocks/PostServiceMock';
import { TagServiceMOCK } from '../Mocks/TagServiceMock';
import Post from '../../Domain/Models/Post/Post';
import LikePostDTO from '../../Domain/Dtos/Post/LikePostDTO';
import ITagService from '../../Application.Services/Tag/ITagService';
import User from '../../Domain/Models/User/User';
import { createTestPost } from '../Helpers/postUtils';
import * as AddPostRequestHandler from '../../WebApi/Controllers/PostsController/AddPostRequestHandler';
import * as DeletePostRequestHandler from '../../WebApi/Controllers/PostsController/DeletePostRequestHandler';
import * as EditPostRequestHandler from '../../WebApi/Controllers/PostsController/EditPostRequestHandler';
import * as GetPostByPostIdRequestHandler from '../../WebApi/Controllers/PostsController/GetPostByPostIdRequestHandler';
import * as GetPostsByUserIdRequestHandler from '../../WebApi/Controllers/PostsController/GetPostsByUserIdRequestHandler';
import * as getPostByCategoryId from '../../WebApi/Controllers/PostsController/GetPostsByCategoryIdRequestHandler';
import * as GetPostLikesRequestHandler from '../../WebApi/Controllers/PostsController/GetPostLikesRequestHandler';
import * as GetPostUserLikeStatus from '../../WebApi/Controllers/PostsController/GetPostUserLikeStatus';
import * as SetLikeRequestHandler from '../../WebApi/Controllers/PostsController/SetLikeRequestHandler';
import * as SetPostAsUserFavouriteHandler from '../../WebApi/Controllers/PostsController/SetPostAsUserFavouriteHandler';
import IAuthorizationService from '../../Application.Services/Authorization/IAuthorizationService';
import { AuthorizationServiceMOCK } from '../Mocks/AuthorizationService';
import { AuthenticatedRequest } from '../../Domain/Models/User/AuthenticatedRequest';

describe('Post routes', () => {
  let postRoute: PostRoute;
  let postService: IPostService;
  const authorizationService: IAuthorizationService =
    new AuthorizationServiceMOCK();
  const tagService: ITagService = new TagServiceMOCK();
  let container: Container;
  let request: Partial<AuthenticatedRequest>;
  let response: Partial<Response>;

  beforeEach(() => {
    request = {} as AuthenticatedRequest;
    response = {
      send: (body?) => body,
      status: function () {
        return this as Response;
      },
      redirect: () => {
        // Empty body
      }
    };
    container = new Container();
    container.bind<IPostService>(TYPES.IPostService).to(PostServiceMOCK);
    container.bind<ITagService>(TYPES.ITagService).to(TagServiceMOCK);

    postService = container.get(TYPES.IPostService);
    postRoute = new PostRoute(postService, authorizationService, tagService);
  });

  describe('success cases', () => {
    it('should return a response with success property true and msg "Post added", when adding a post succeeds', async () => {
      const testPost = createTestPost();
      const stubHandler = vitest
        .spyOn(AddPostRequestHandler, 'handleAddPost')
        .mockImplementation(() => {
          return Promise.resolve({
            success: true,
            postID: testPost.id,
            msg: 'Post added'
          });
        });
      const spyStatus = vitest.spyOn(response, 'status');
      const spySend = vitest.spyOn(response, 'send');

      await postRoute.addPost(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledExactlyOnceWith(
        request,
        postService,
        authorizationService
      );
      expect(spyStatus).toHaveBeenCalledExactlyOnceWith(201);
      expect(spySend).toHaveBeenCalledExactlyOnceWith({
        success: true,
        postID: testPost.id,
        msg: 'Post added'
      });
    });
    it("should return a response with a key posts and as value the user's posts, filtered by his/her id", async () => {
      const userPosts = [createTestPost(), createTestPost(2, 2, [], 2)];
      const postsResponse = Post.toPostArrayResponse(userPosts);
      const stubHandler = vitest
        .spyOn(GetPostsByUserIdRequestHandler, 'handleGetPostsByUserId')
        .mockImplementation(() => {
          return Promise.resolve({ posts: postsResponse });
        });
      const spySend = vitest.spyOn(response, 'send');

      await postRoute.getPostsByUserId(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledExactlyOnceWith(
        request,
        response,
        postService
      );
      expect(spySend).toHaveBeenCalledExactlyOnceWith({ posts: postsResponse });
    });

    // it('should return a response a key posts and as value all the posts', async() => {
    //     const userPosts = [createTestPost(), createAnotherTestPost()];
    //     const postsResponse = Post.toPostArrayResponse(userPosts);
    //     const stubHandler = vitest.spyOn(PostHandlers, "handleGetAllPosts").mockImplementation(() => {
    //         return Promise.resolve({ posts: postsResponse });
    //     });
    //     const spySend = vitest.spyOn(response, "send");
    //     const execute = await postRoute.getAllPosts(request, response);

    //     stubHandler.restore();
    //     expect(stubHandler).toHaveBeenCalledExactlyOnceWith(request, response, postService);
    //     expect(spySend).toHaveBeenCalledExactlyOnceWith({ posts: postsResponse });
    // });

    it('should return a response with a key post and as value the post with the matching id', async () => {
      const testPost = createTestPost();
      const stubHandler = vitest
        .spyOn(GetPostByPostIdRequestHandler, 'handleGetPostByPostId')
        .mockImplementation(() => {
          return Promise.resolve({ post: Post.toPostResponse(testPost) });
        });
      const spySend = vitest.spyOn(response, 'send');

      await postRoute.getPostById(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledExactlyOnceWith(
        request,
        response,
        postService
      );
      expect(spySend).toHaveBeenCalledExactlyOnceWith({
        post: Post.toPostResponse(testPost)
      });
    });

    it('should return a response with a key posts and as value the posts filtered by a category id', async () => {
      const userPosts = [createTestPost(), createTestPost(2, 2, [], 2)];
      const stubHandler = vitest
        .spyOn(getPostByCategoryId, 'handleGetPostsByCategoryId')
        .mockImplementation(() => {
          return Promise.resolve({
            posts: Post.toPostArrayResponse(userPosts)
          });
        });
      const spySend = vitest.spyOn(response, 'send');

      await postRoute.getPostByCategoryId(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledExactlyOnceWith(
        request,
        response,
        postService
      );
      expect(spySend).toHaveBeenCalledExactlyOnceWith({
        posts: Post.toPostArrayResponse(userPosts)
      });
    });

    it('should return a response with property success true and msg "Like set to true/false for post with post id {postId}", when the user\'s post like status is set', async () => {
      const likePostDTO: LikePostDTO = {
        post_id: 1,
        like: true
      };
      const stubHandler = vitest
        .spyOn(SetLikeRequestHandler, 'handleSetLikeRequest')
        .mockImplementation(() => {
          return Promise.resolve({
            success: true,
            msg: `Like set to ${likePostDTO.like} for post with post id ${likePostDTO.post_id}`
          });
        });
      const spySend = vitest.spyOn(response, 'send');

      await postRoute.likePost(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledExactlyOnceWith(
        request,
        response,
        postService
      );
      expect(spySend).toHaveBeenCalledExactlyOnceWith({
        success: true,
        msg: `Like set to ${likePostDTO.like} for post with post id ${likePostDTO.post_id}`
      });
    });

    it("should return a response with property like with the user's post like status", async () => {
      const stubHandler = vitest
        .spyOn(GetPostUserLikeStatus, 'handleGetPostLikeStatusRequest')
        .mockImplementation(() => {
          return Promise.resolve({ like: true });
        });
      const spySend = vitest.spyOn(response, 'send');

      await postRoute.getPostLikeStatus(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledExactlyOnceWith(
        request,
        response,
        postService
      );
      expect(spySend).toHaveBeenCalledExactlyOnceWith({ like: true });
    });

    it("should return a response with property likes with the number of a post's likes", async () => {
      const stubHandler = vitest
        .spyOn(GetPostLikesRequestHandler, 'handleGetPostLikesRequest')
        .mockImplementation(() => {
          return Promise.resolve({ likes: 50 });
        });
      const spySend = vitest.spyOn(response, 'send');

      await postRoute.getPostLikes(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledExactlyOnceWith(
        request,
        response,
        postService
      );
      expect(spySend).toHaveBeenCalledExactlyOnceWith({ likes: 50 });
    });

    it('should return a successful response with the deleted post id', async () => {
      const deletedPostId = 1;
      const stubHandler = vitest
        .spyOn(DeletePostRequestHandler, 'handleDeletePostRequest')
        .mockImplementation(() => {
          return Promise.resolve({
            success: true,
            msg: 'Post deleted',
            postId: deletedPostId
          });
        });
      const spySend = vitest.spyOn(response, 'send');

      await postRoute.deletePostById(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledExactlyOnceWith(
        request,
        response,
        postService
      );
      expect(spySend).toHaveBeenCalledExactlyOnceWith({
        success: true,
        msg: 'Post deleted',
        postId: deletedPostId
      });
    });

    it('should return a response with a key postId and as value the post id when editing a post succeeds', async () => {
      const stubHandler = vitest
        .spyOn(EditPostRequestHandler, 'handleEditPost')
        .mockImplementation(() => {
          return Promise.resolve(1);
        });
      const spySend = vitest.spyOn(response, 'send');

      await postRoute.editPostWithId(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledExactlyOnceWith(
        request,
        response,
        postService
      );
      expect(spySend).toHaveBeenCalledExactlyOnceWith({ postId: 1 });
    });

    it("should return a response with a key postId and as value the post id when setting a post as user's favourite", async () => {
      request.body = { postId: 100 };
      request.user = { id: 1 } as User;
      const stubHandler = vitest
        .spyOn(SetPostAsUserFavouriteHandler, 'handleSetPostAsUserFavourite')
        .mockImplementation(() => {
          return Promise.resolve({ postId: 100 });
        });
      const spySend = vitest.spyOn(response, 'send');

      await postRoute.setPostAsUserFavourite(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledExactlyOnceWith(100, 1, postService);
      expect(spySend).toHaveBeenCalledExactlyOnceWith({ postId: 100 });
    });

    it('should return a response with a key tags and as value all the available tags', async () => {
      const mockedTags = [
        { id: 1, name: 'Javascipt' },
        { id: 2, name: 'Typescript' }
      ];
      const stubHandler = vitest
        .spyOn(TagHandlers, 'handleGetTags')
        .mockImplementation(() => {
          return Promise.resolve(mockedTags);
        });
      const spySend = vitest.spyOn(response, 'send');
      await postRoute.getTags(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledExactlyOnceWith(
        request,
        response,
        tagService
      );
      expect(spySend).toHaveBeenCalledExactlyOnceWith({ tags: mockedTags });
    });
  });
  describe('error cases', () => {
    it('should handle the error when adding the post fails', async () => {
      const error = { message: 'ErrorMessage', stack: 'ErrorStackTrace' };
      const stubHandler = vitest
        .spyOn(AddPostRequestHandler, 'handleAddPost')
        .mockImplementation(() => {
          throw error;
        });
      const stubHandleError = vitest.spyOn(ErrorHandler, 'handleError');

      await postRoute.addPost(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandleError).toHaveBeenCalledExactlyOnceWith(error, response);
    });

    it('should handle the error when deleting a post fails', async () => {
      const error = { message: 'ErrorMessage', stack: 'ErrorStackTrace' };
      const stubHandler = vitest
        .spyOn(DeletePostRequestHandler, 'handleDeletePostRequest')
        .mockImplementation(() => {
          throw error;
        });
      const stubHandleError = vitest.spyOn(ErrorHandler, 'handleError');

      await postRoute.deletePostById(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandleError).toHaveBeenCalledExactlyOnceWith(error, response);
    });
    it("should handle the error when trying to edit a post that doesn't exist", async () => {
      const error = { message: 'ErrorMessage', stack: 'ErrorStackTrace' };
      const stubHandler = vitest
        .spyOn(EditPostRequestHandler, 'handleEditPost')
        .mockImplementation(() => {
          throw error;
        });
      const stubHandleError = vitest.spyOn(ErrorHandler, 'handleError');

      await postRoute.editPostWithId(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandleError).toHaveBeenCalledExactlyOnceWith(error, response);
    });

    it('should handle the error when setting a post as favourite fails', async () => {
      request.body = { postId: 100 };
      request.user = { id: 1 } as User;
      const error = { message: 'ErrorMessage', stack: 'ErrorStackTrace' };
      const stubHandler = vitest
        .spyOn(SetPostAsUserFavouriteHandler, 'handleSetPostAsUserFavourite')
        .mockImplementation(() => {
          throw error;
        });
      const stubHandleError = vitest.spyOn(ErrorHandler, 'handleError');

      await postRoute.setPostAsUserFavourite(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandleError).toHaveBeenCalledExactlyOnceWith(error, response);
    });

    it('should set a response with the errorMessage "Something went wrong when retrieving tags" when getting the tags fails', async () => {
      const stubHandler = vitest
        .spyOn(TagHandlers, 'handleGetTags')
        .mockImplementation(() => {
          throw new Error();
        });
      const spySend = vitest.spyOn(response, 'send');

      await postRoute.getTags(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledExactlyOnceWith(
        request,
        response,
        tagService
      );
      expect(spySend).toHaveBeenCalledExactlyOnceWith({
        errorMessage: 'Something went wrong when retrieving tags'
      });
    });
  });
});
