import * as express from "express";
import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;

import { handleGetPostLikeStatusRequest } from '../../../WebApi/Controllers/PostsController/index';
import IPostService from "../../../Application.Services/Post/IPostService";
import { PostServiceMOCK } from "../../Mocks/PostServiceMock";
import Post from "../../../Domain/Models/Post/Post";

describe('GetPostUserLikeStatus', () => {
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
            params: {},
            user: {}
        } as express.Request;
        postService = new PostServiceMOCK();
    });

    it('should return an object with like property set to true when requesting a user\'s post that he\/she already liked', async() => {
        const userId = 1;
        const dummyPost = new Post(1, 'test title', 'test short_body','test body', 0, userId, '2019/06/01', "path/to/profile/image/url", 'path/to/image', 1);
        request.user.id = dummyPost.user_id;
        request.params.postId = dummyPost.id;
        const stubAGetPostUserLikeStatus = sinon.stub(postService, "getIfUserLikesPostByPostId").callsFake((userId: number, postId: number) => Promise.resolve(true));
        const handler = handleGetPostLikeStatusRequest(request, response, postService);
        const result = await handler;

        stubAGetPostUserLikeStatus.restore();
        expect(handler).to.be.instanceOf(Promise);
        expect(stubAGetPostUserLikeStatus.calledOnceWith(dummyPost.user_id, dummyPost.id)).to.be.true;
        expect(result).deep.equal({ like: true });
    });
});