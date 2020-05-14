import * as express from "express";
import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;

import { handleGetPostLikesRequest } from '../../../WebApi/Controllers/PostsController/index';
import IPostService from "../../../Application.Services/Post/IPostService";
import { PostServiceMOCK } from "../../Mocks/PostServiceMock";

describe('GetPostLikesRequestHandler', () => {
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

    it('should return an object with a likes property and as value the post likes', async() => {
        const postId = 1;
        const noOfLikes = 5;
        const stubGetNumberOfPostLikes = sinon.stub(postService, "getNumberOfPostLikes").callsFake((postId: number) => Promise.resolve(noOfLikes));
        request.params.postId = postId;
        const handler = handleGetPostLikesRequest(request, response, postService);
        const result = await handler;

        stubGetNumberOfPostLikes.restore();
        expect(stubGetNumberOfPostLikes.calledOnceWith(postId)).to.be.true;
        expect(handler).to.be.instanceOf(Promise);
        expect(result).deep.equal({ likes: noOfLikes });
    });
});