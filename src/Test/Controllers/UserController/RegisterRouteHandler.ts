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
import User from '../../../Domain/Models/User/User';
import Role from '../../../Domain/Models/Role/Role';

function createTestUser(): User {
    return new User(
        1,
        Role.Human,
        "first_name",
        "last_name",
        "test@test.com",
        "test username",
        "test pass",
        "test job_desc",
        "test address",
        111111111,
        "http://www.someurl.com",
        new Date()
    )
}

function createRegisterUserDTO(): RegisterUserDTO {
    return {
        first_name: "first_name",
        last_name: "last_name",
        email: "test@test.com",
        username: "test username",
        password: "test pass",
        job_desc: "test job_desc",
        address: "test address",
        mobile: 111111111
    };
}

function createRegisterUserDTOWithInvalidUsername(): RegisterUserDTO {
    return {
        first_name: "first_name",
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
    sendEmail(mailOptions: MailOptions) { return 'email' }
}

describe('GetUserByPostIdRequestHandler', () => {
    let request: express.Request;
    let response: express.Response;
    let userService: IUserService;
    let nodeMailerWrapperDouble: INodeMailerWrapper;
    const jwt = {
        sign: (obj1:any, secret:string, obj2:any) => 'token'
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
            params: {},
            body: {}
        } as express.Request;
        userService = new UserServiceMOCK();
        nodeMailerWrapperDouble = new NodeMailerWrapperDouble();
    });

    describe('success cases', () => {
        it('should return an object with success property set to true and msg property set to "This email already exists"', async() => {
            request.body = createRegisterUserDTO();
            const testUser = createTestUser();
            const stubGetByUsername = sinon.stub(userService, "getByUsername").callsFake(() => Promise.resolve(null));
            const stubGetByEmail = sinon.stub(userService, "getByEmail").callsFake(() => Promise.resolve(null));
            const stubInsertUser = sinon.stub(userService, "insertUser").callsFake(() => Promise.resolve({ insertId: testUser.Id }));
            const token = jwt.sign({}, '', {});
            const mailOptions: MailOptions = {
                from: '"KomicGR" <info@komic.gr>',
                to: 'test@test.com',
                subject: "Confirmation Email",
                text: "Please confirm your email by clicking the link",
                html: `<p>Please confirm your email by clicking this <a href='${process.env.BACKEND_URL || 'http://api.komic.gr'}/users/confirmEmail/token>link</a></p><i>This link will be active for 24 hours</i>`
            }

            const stubSendEmail = sinon.stub(nodeMailerWrapperDouble, "sendEmail").callsFake((mailOptions: MailOptions) => {});

            const handler = handleRegisterRequest(request, response, userService, nodeMailerWrapperDouble, jwt)
            const registerResponse = await handler;
            stubGetByUsername.restore();
            stubGetByEmail.restore();
            stubInsertUser.restore();
            stubSendEmail.restore();

            expect(handler).to.be.instanceOf(Promise);
            expect(registerResponse).to.deep.equal({ success: true, msg: "User registered", userId: testUser.Id });
            expect(stubGetByUsername.calledOnceWith(request.body.username)).to.be.true;
            expect(stubGetByEmail.calledOnceWith(request.body.email)).to.be.true;
            expect(stubInsertUser.calledOnceWith(request.body)).to.be.true;
            expect(stubSendEmail.calledOnceWith(mailOptions)).to.be.true;
        });
    });

    describe('error cases', () => {
    
        it('should return an object with success property set to false and msg property set to "Username must have at least 3 characters."', async() => {
            const spyGetByUsername = sinon.spy(userService, "getByUsername");
            const spyGetByEmail = sinon.spy(userService, "getByEmail");
            const spyInsertUser = sinon.spy(userService, "insertUser");
            const spySendEmail = sinon.spy(nodeMailerWrapperDouble, "sendEmail");
            request.body = createRegisterUserDTOWithInvalidUsername();

            const handler = handleRegisterRequest(request, response, userService, nodeMailerWrapperDouble, jwt)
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

            const handler = handleRegisterRequest(request, response, userService, nodeMailerWrapperDouble, jwt)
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
        it('should return an object with success property set to false and msg property set to "This username already exists"', async() => {
            request.body = createRegisterUserDTO();
            const testUser = createTestUser();
            const stubGetByUsername = sinon.stub(userService, "getByUsername").callsFake(() => Promise.resolve(testUser));
            const spyGetByEmail = sinon.spy(userService, "getByEmail");
            const spyInsertUser = sinon.spy(userService, "insertUser");
            const spySendEmail = sinon.spy(nodeMailerWrapperDouble, "sendEmail");
            const handler = handleRegisterRequest(request, response, userService, nodeMailerWrapperDouble, jwt)
            const registerResponse = await handler;
            stubGetByUsername.restore();
            spyGetByEmail.restore();
            spyInsertUser.restore();
            spySendEmail.restore();

            expect(handler).to.be.instanceOf(Promise);
            expect(registerResponse).to.deep.equal({ success: false, msg: "This username already exists" });
            expect(stubGetByUsername.calledOnceWith(request.body.username)).to.be.true;
            expect(spyGetByEmail.calledOnceWith(request.body.email)).to.be.false;
            expect(spyInsertUser.calledOnceWith(request.body)).to.be.false;
            expect(spySendEmail.calledOnce).to.be.false;
        });
        it('should return an object with success property set to false and msg property set to "This email already exists"', async() => {
            request.body = createRegisterUserDTO();
            const testUser = createTestUser();
            const stubGetByUsername = sinon.stub(userService, "getByUsername").callsFake(() => Promise.resolve(null));
            const stubGetByEmail = sinon.stub(userService, "getByEmail").callsFake(() => Promise.resolve(testUser));
            const spyInsertUser = sinon.spy(userService, "insertUser");
            const spySendEmail = sinon.spy(nodeMailerWrapperDouble, "sendEmail");
            const handler = handleRegisterRequest(request, response, userService, nodeMailerWrapperDouble, jwt)
            const registerResponse = await handler;
            stubGetByUsername.restore();
            stubGetByEmail.restore();
            spyInsertUser.restore();
            spySendEmail.restore();

            expect(handler).to.be.instanceOf(Promise);
            expect(registerResponse).to.deep.equal({ success: false, msg: "This email already exists" });
            expect(stubGetByUsername.calledOnceWith(request.body.username)).to.be.true;
            expect(stubGetByEmail.calledOnceWith(request.body.email)).to.be.true;
            expect(spyInsertUser.calledOnceWith(request.body)).to.be.false;
            expect(spySendEmail.calledOnce).to.be.false;
        });
    });
});