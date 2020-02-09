import * as express from "express";
import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;

import { handleGetPostByPostId } from '../../../WebApi/Controllers/PostsController/index';
import IPostService from "../../../Application.Services/Post/IPostService";
import { PostServiceMOCK } from "../../Mocks/PostServiceMock";
import Post from "../../../Domain/Models/Post/Post";

describe('GetPostByPostIdRequestHandler', () => {
    let request: express.Request;
    let response: express.Response;
    let postService: IPostService;

    beforeEach(() => {
        response = {
            send: (body?: any) => {},
            json: (body?: any) => {},
            redirect: (body?: any) => {},
            status: (body?: any) => {}
        } as express.Response;
        request = {
            get: (name: string) => {},
            params: {}
        } as express.Request;
        postService = new PostServiceMOCK();
    });

    it('should return an object with a post property and as value the post response', async() => {
        const dummyPost = new Post(1, 'test title', 'test short_body','test body', 0, 1, '2019/06/01', "path/to/profile/image/url", 'path/to/image', 1);
        const stubGetPostByPostId = sinon.stub(postService, "getPostByPostId").callsFake((postId: number) => Promise.resolve(dummyPost));
        request.params.postId = dummyPost.id;
        const handler = handleGetPostByPostId(request, response, postService);
        const result = await handler;

        stubGetPostByPostId.restore();
        expect(stubGetPostByPostId.calledOnceWith(dummyPost.id)).to.be.true;
        expect(handler).to.be.instanceOf(Promise);
        expect(result.post).deep.equal(Post.toPostResponse(dummyPost));
    });
});