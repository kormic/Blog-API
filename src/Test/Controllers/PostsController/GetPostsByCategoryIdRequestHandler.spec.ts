import { Response } from 'express';

import { handleGetPostsByCategoryId } from '../../../WebApi/Controllers/PostsController/index';
import IPostService from '../../../Application.Services/Post/IPostService';
import { PostServiceMOCK } from '../../Mocks/PostServiceMock';
import Post from '../../../Domain/Models/Post/Post';
import { createTestPost } from '../../Helpers/postUtils';
import { AuthenticatedRequest } from '../../../Domain/Models/User/AuthenticatedRequest';

describe('GetPostsByCategoryIdRequestHandler', () => {
  let request: Partial<AuthenticatedRequest> = {};
  const response: Partial<Response> = {};
  let postService: IPostService;

  beforeEach(() => {
    request = {
      query: {}
    };
    postService = new PostServiceMOCK();
  });

  it('should return an object with a post property and as value the post response', async () => {
    const dummyPosts = [createTestPost(), createTestPost(2, 1, [], 1)];
    const categoryId = String(dummyPosts[0].category_id);
    const stubGetPostsByCategoryId = vitest
      .spyOn(postService, 'getPostsByCategoryId')
      .mockImplementation((categoryId: number) => Promise.resolve(dummyPosts));
    request.query!.categoryId = categoryId;
    request.query!.offset = '0';
    request.query!.limit = '5';
    const handler = handleGetPostsByCategoryId(
      request as AuthenticatedRequest,
      response as Response,
      postService
    );
    const result = await handler;
    expect(stubGetPostsByCategoryId).toHaveBeenCalledExactlyOnceWith(
      +categoryId,
      0,
      5
    );
    expect(handler).to.be.instanceOf(Promise);
    expect(result).deep.equal({ posts: Post.toPostArrayResponse(dummyPosts) });
  });
});
