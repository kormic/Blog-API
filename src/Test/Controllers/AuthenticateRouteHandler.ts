import * as express from 'express';
import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;

import { handleAuthenticateRequest} from '../../WebApi/Controllers/UserController/index';
import IUserService from '../../Application.Services/User/IUserService';
import { UserServiceMOCK } from '../Mocks/UserServiceMock';

import User from '../../Domain/Models/User/User';
import Role from '../../Domain/Models/Role/Role';

function createTestUser(): User {
    return new User(
        1,
        Role.Human,
        "Test User First Name",
        "Test User Last Name",
        "test@test.com",
        "TestUsername",
        "Test Password",
        "Test Job description",
        "Test address",
        1234567890,
        "http://www.someurl.com",
        new Date(),
        true
    )
}

describe('AuthenticateRouteHandler', () => {
    let request: express.Request;
    let response: express.Response;
    let userService: IUserService
    const success = {
        success: true,
        token: 'JWT ' + 'demo token'
    };
    const jwt = {
        sign: (obj1:any, secret:string, obj2:any) => 'demo token'
    }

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
            params: {}
        } as express.Request;
        userService = new UserServiceMOCK();
    })

    it('should return an object with success property true and a token property with the jwt token', async() => {
        const testUser = createTestUser();
        const stubGetByUsername = sinon.stub(userService, "getByUsername").callsFake(() => {
            return Promise.resolve(testUser)
        });
        const stubComparePassword = sinon.stub(userService, "comparePassword").callsFake(() => {
            return Promise.resolve(true)
        });

        request.body.username = testUser.username;
        request.body.password = testUser.password;
        
        const handler = handleAuthenticateRequest(request, response, userService, jwt);
        const user = await handler;

        stubGetByUsername.restore();
        stubComparePassword.restore();

        expect(handler).to.be.instanceOf(Promise);
        expect(stubGetByUsername.calledOnceWith(testUser.username)).to.be.true;
        expect(stubComparePassword.calledOnceWith(request.body.password, testUser.password)).to.be.true;
        expect(user).to.deep.equal(success);
    })
})