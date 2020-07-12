import * as express from "express";
import * as sinon from "sinon";
import * as chai from "chai";
const expect = chai.expect;

import { handleGetTags } from "../../../WebApi/Controllers/TagsController";
import ITagService from "../../../Application.Services/Tag/ITagService";
import { TagServiceMOCK } from "../../Mocks/TagServiceMock";
import { mock } from "sinon";

describe("GetTagstRequestHandler", () => {
  let request: express.Request;
  let response: express.Response;
  let tagService: ITagService;

  beforeEach(() => {
    response = {
      send: (body?: any) => {},
      json: (body?: any) => {},
      redirect: (body?: any) => {},
      status: (body?: any) => {},
    } as express.Response;
    request = {
      get: (name: string) => {},
      params: {},
    } as express.Request;
    tagService = new TagServiceMOCK();
  });

  it("should return all the tags", async () => {
    const mockedTags = [
      { id: 1, name: "tag1" },
      { id: 2, name: "tag2" },
    ];
    const stubGetTags = sinon
      .stub(tagService, "getTags")
      .callsFake(() => Promise.resolve(mockedTags));
    const handler = handleGetTags(request, response, tagService);
    const result = await handler;

    stubGetTags.restore();
    expect(handler).to.be.instanceOf(Promise);
    expect(result).equal(mockedTags);
  });
});
