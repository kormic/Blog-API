import { Response } from 'express';

import { handleGetPostsByUserId } from '../../../WebApi/Controllers/PostsController/index';
import IPostService from '../../../Application.Services/Post/IPostService';
import { PostServiceMOCK } from '../../Mocks/PostServiceMock';
import Post from '../../../Domain/Models/Post/Post';
import { createTestPost } from '../../Helpers/postUtils';
import { AuthenticatedRequest } from '../../../Domain/Models/User/AuthenticatedRequest';

describe('GetPostsByUserIdRequestHandler', () => {
  let request: Partial<AuthenticatedRequest> = {};
  const response: Partial<Response> = {};
  let postService: IPostService;

  beforeEach(() => {
    request = {
      params: {},
      query: {
        offset: '0',
        limit: '5'
      }
    };
    postService = new PostServiceMOCK();
  });

  it('should return an object with a posts property and as value the posts array response when requesting the posts of a user by his/her id', async () => {
    const dummyPosts = [createTestPost(), createTestPost(2, 2, [], 1)];
    const userId = String(dummyPosts[0].user_id);
    const stubGetPostsByUserId = vitest
      .spyOn(postService, 'getPostsByUserId')
      .mockImplementation((userId: number) => Promise.resolve(dummyPosts));
    request.params!.userId = userId;
    const handler = handleGetPostsByUserId(
      request as AuthenticatedRequest,
      response as Response,
      postService
    );
    const result = await handler;
    expect(stubGetPostsByUserId).toHaveBeenCalledExactlyOnceWith(
      dummyPosts[0].user_id,
      0,
      5
    );
    expect(handler).to.be.instanceOf(Promise);
    expect(result).deep.equal({ posts: Post.toPostArrayResponse(dummyPosts) });
  });
});
