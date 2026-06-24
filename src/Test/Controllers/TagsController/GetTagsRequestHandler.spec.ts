import { Response } from 'express';

import { handleGetTags } from '../../../WebApi/Controllers/TagsController';
import ITagService from '../../../Application.Services/Tag/ITagService';
import { TagServiceMOCK } from '../../Mocks/TagServiceMock';
import { AuthenticatedRequest } from '../../../Domain/Models/User/AuthenticatedRequest';

describe('GetTagsRequestHandler', () => {
  let request: AuthenticatedRequest;
  let response: Response;
  let tagService: ITagService;

  beforeEach(() => {
    tagService = new TagServiceMOCK();
  });

  it('should return all the tags', async () => {
    const mockedTags = [
      { id: 1, name: 'tag1' },
      { id: 2, name: 'tag2' }
    ];
    vitest
      .spyOn(tagService, 'getTags')
      .mockImplementation(() => Promise.resolve(mockedTags));
    const handler = handleGetTags(
      request as AuthenticatedRequest,
      response as Response,
      tagService
    );

    const result = await handler;

    expect(handler).to.be.instanceOf(Promise);
    expect(result).equal(mockedTags);
  });
});
