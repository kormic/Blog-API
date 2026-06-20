import { Response } from 'express';

import { handleGetPostLikesRequest } from '../../../WebApi/Controllers/PostsController/index';
import IPostService from '../../../Application.Services/Post/IPostService';
import { PostServiceMOCK } from '../../Mocks/PostServiceMock';
import { AuthenticatedRequest } from '../../../Domain/Models/User/AuthenticatedRequest';

describe('GetPostLikesRequestHandler', () => {
  let request: Partial<AuthenticatedRequest> = {};
  const response: Partial<Response> = {};
  let postService: IPostService;

  beforeEach(() => {
    request = {
      params: {}
    };
    postService = new PostServiceMOCK();
  });

  it('should return an object with a likes property and as value the post likes', async () => {
    const postId = '1';
    const noOfLikes = 5;
    const stubGetNumberOfPostLikes = vitest
      .spyOn(postService, 'getNumberOfPostLikes')
      .mockImplementation((postId: number) => Promise.resolve(noOfLikes));
    request.params!.postId = postId;
    const handler = handleGetPostLikesRequest(
      request as AuthenticatedRequest,
      response as Response,
      postService
    );
    const result = await handler;
    expect(stubGetNumberOfPostLikes).toHaveBeenCalledExactlyOnceWith(+postId);
    expect(handler).to.be.instanceOf(Promise);
    expect(result).deep.equal({ likes: noOfLikes });
  });
});
