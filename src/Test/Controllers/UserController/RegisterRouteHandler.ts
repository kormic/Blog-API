import * as express from'express';
import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;

import { handleRegisterRequest } from '../../../WebApi/Controllers/UserController/index';

import IUserService from '../../../Application.Services/User/IUserService';
import { UserServiceMOCK } from '../../Mocks/UserServiceMock';
import INodeMailerWrapper from '../../../Helpers/NodeMailer/INodeMailerWrapper';

import MailOptions from '../../../Domain/Dtos/MailOptionsDTO';
import RegisterUserDTO from '../../../Domain/Dtos/User/RegisterUserDTO';

function createRegisterUserDTOWithInvalidUsername(): RegisterUserDTO {
    return {
        first_name: "first",
        last_name: "last_name",
        email: "test@test.com",
        username: "te",
        password: "test pass",
        job_desc: "test job_desc",
        address: "test address",
        mobile: 111111111
    };
}

function createRegisterUserDTOWithInvalidPassword(): RegisterUserDTO {
    return {
        first_name: "first",
        last_name: "last_name",
        email: "test@test.com",
        username: "test username",
        password: "pass",
        job_desc: "test job_desc",
        address: "test address",
        mobile: 111111111
    };
}

class NodeMailerWrapperDouble implements INodeMailerWrapper {
    getTransporter(): any { return null; }
    sendEmail(mailOptions: MailOptions) {}
}

describe('GetUserByPostIdRequestHandler', () => {
    let request: express.Request;
    let response: express.Response;
    let userService: IUserService;
    let nodeMailerWrapperDouble: INodeMailerWrapper;

    describe('error cases', () => {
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
                body: {}
            } as express.Request;
            userService = new UserServiceMOCK();
            nodeMailerWrapperDouble = new NodeMailerWrapperDouble();
        });
    
        it('should return an object with success property set to false and msg property set to "Username must have at least 3 characters."', async() => {
            const spyGetByUsername = sinon.spy(userService, "getByUsername");
            const spyGetByEmail = sinon.spy(userService, "getByEmail");
            const spyInsertUser = sinon.spy(userService, "insertUser");
            const spySendEmail = sinon.spy(nodeMailerWrapperDouble, "sendEmail");
            request.body = createRegisterUserDTOWithInvalidUsername();

            const handler = handleRegisterRequest(request, response, userService, nodeMailerWrapperDouble)
            const registerResponse = await handler;
            spyGetByUsername.restore();
            spyGetByEmail.restore();
            spyInsertUser.restore();
            spySendEmail.restore();

            expect(handler).to.be.instanceOf(Promise);
            expect(registerResponse).to.deep.equal({ success: false, msg: "Username must have at least 3 characters." });
            expect(spyGetByUsername.calledOnceWith(request.body.username)).to.be.false;
            expect(spyGetByEmail.calledOnceWith(request.body.email)).to.be.false;
            expect(spyInsertUser.calledOnceWith(request.body)).to.be.false;
            expect(spySendEmail.calledOnce).to.be.false;
        });
        it('should return an object with success property set to false and msg property set to "Password must have at least 3 characters."', async() => {
            const spyGetByUsername = sinon.spy(userService, "getByUsername");
            const spyGetByEmail = sinon.spy(userService, "getByEmail");
            const spyInsertUser = sinon.spy(userService, "insertUser");
            const spySendEmail = sinon.spy(nodeMailerWrapperDouble, "sendEmail");
            request.body = createRegisterUserDTOWithInvalidPassword();

            const handler = handleRegisterRequest(request, response, userService, nodeMailerWrapperDouble)
            const registerResponse = await handler;
            spyGetByUsername.restore();
            spyGetByEmail.restore();
            spyInsertUser.restore();
            spySendEmail.restore();

            expect(handler).to.be.instanceOf(Promise);
            expect(registerResponse).to.deep.equal({ success: false, msg: "Password must have at least 8 characters." });
            expect(spyGetByUsername.calledOnceWith(request.body.username)).to.be.false;
            expect(spyGetByEmail.calledOnceWith(request.body.email)).to.be.false;
            expect(spyInsertUser.calledOnceWith(request.body)).to.be.false;
            expect(spySendEmail.calledOnce).to.be.false;
        });
    });
});