import { Request, Response } from "express";
import sinon from 'sinon';
import chai from 'chai';
const expect = chai.expect;

import { handleGetPostsByCategoryId } from '../../../WebApi/Controllers/PostsController/index';
import IPostService from "../../../Application.Services/Post/IPostService";
import { PostServiceMOCK } from "../../Mocks/PostServiceMock";
import Post from "../../../Domain/Models/Post/Post";

describe('GetPostsByCategoryIdRequestHandler', () => {
    let request: Partial<Request> = {};
    let response: Partial<Response> = {};
    let postService: IPostService;

    beforeEach(() => {
        request = {
            query: {}
        };
        postService = new PostServiceMOCK();
    });

    it('should return an object with a post property and as value the post response', async () => {
        const dummyPosts = [
            new Post(1, 'test title', 'test short_body', 'test body', 0, 1, '2019/06/01', "path/to/profile/image/url", 'path/to/image', 1),
            new Post(2, 'test title 2', 'test short_body 2', 'test body 2', 0, 1, '2019/06/01', "path/to/profile/image/url", 'path/to/image', 1)
        ]
        const categoryId = String(dummyPosts[0].category_id);
        const stubGetPostsByCategoryId = sinon.stub(postService, "getPostsByCategoryId").callsFake((categoryId: number) => Promise.resolve(dummyPosts));
        request.query!.categoryId = categoryId;
        request.query!.offset = '0';
        request.query!.limit = '5';
        const handler = handleGetPostsByCategoryId(request as Request, response as Response, postService);
        const result = await handler;

        stubGetPostsByCategoryId.restore();
        expect(stubGetPostsByCategoryId.calledOnceWith(+categoryId)).to.be.true;
        expect(handler).to.be.instanceOf(Promise);
        expect(result).deep.equal({ posts: Post.toPostArrayResponse(dummyPosts) });
    });
});