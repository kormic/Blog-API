import * as express from 'express';
import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;

import { handleUploadProfileImageUrlRequest } from '../../../WebApi/Controllers/UserController/index';
import IUserService from "../../../Application.Services/User/IUserService";
import { UserServiceMOCK } from "../../Mocks/UserServiceMock";

describe('UploadProfileImageUrlHandler', () => {
    let userServiceMock: IUserService;
    let response: express.Response;
    let request: express.Request;
    
    beforeEach(() => {
        response = {
            send: (body?: any) => {},
            json: (body?: any) => {},
            redirect: (body?: any) => {},
            status: (body?: any) => {}
        } as express.Response;
        request = {
            get: (name: string) => {},
            body: {
                username: 'username',
                password: 'password'
            },
            params: {},
            user: {
                id: 1
            }
        } as express.Request;
        userServiceMock = new UserServiceMOCK();
    });

    it('should return an object with success property true and msg "Profile Image Url added succesfully"', async() => {
        const stubSetProfileImageUrl = sinon.stub(userServiceMock, "setProfileImageUrl").callsFake(() => Promise.resolve(true));

        const handler = handleUploadProfileImageUrlRequest(request, response, userServiceMock);
        const updated = await handler;

        stubSetProfileImageUrl.restore();
        expect(handler).to.be.instanceOf(Promise);
        expect(updated).to.deep.equal({ success: true, msg: "Profile Image Url added succesfully" });
    });

    it('should return an object with success property fale and msg "Profile Image Url added succesfully"', async() => {
        const stubSetProfileImageUrl = sinon.stub(userServiceMock, "setProfileImageUrl").callsFake(() => Promise.resolve(false));

        const handler = handleUploadProfileImageUrlRequest(request, response, userServiceMock);
        const updated = await handler;

        stubSetProfileImageUrl.restore();
        expect(handler).to.be.instanceOf(Promise);
        expect(updated).to.deep.equal({ success: false, msg: "Profile Image Url added succesfully" });
    });
})