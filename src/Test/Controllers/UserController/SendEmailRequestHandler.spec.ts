import * as express from'express';
import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;
const config = require('config');

import { handleSendEmailRequest } from '../../../WebApi/Controllers/UserController/index';
import INodeMailerWrapper from '../../../Helpers/NodeMailer/INodeMailerWrapper';
import MailOptions from '../../../Domain/Dtos/MailOptionsDTO';
import IUserService from '../../../Application.Services/User/IUserService';
import { UserServiceMOCK } from '../../Mocks/UserServiceMock';
import User from '../../../Domain/Models/User/User';
import Role from '../../../Domain/Models/Role/Role';

class NodeMailerWrapperDouble implements INodeMailerWrapper {
    getTransporter(): any { return null; }
    sendEmail(mailOptions: MailOptions) { }
}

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

describe('SendEmailRequestHandler', () => {
    let request: express.Request;
    let response: express.Response;
    let userServiceDouble: IUserService;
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
            body: {}
        } as express.Request;
        nodeMailerWrapperDouble = new NodeMailerWrapperDouble();
        userServiceDouble = new UserServiceMOCK();
    });

    it('should return true if the mail has been sent successfully', async() => {
        const testUser = createTestUser();
        request.body.email = testUser.email;
        const token = jwt.sign({}, '', {});

        const mailOptions: MailOptions = {
            from: '"KomicGR" <info@komic.gr>',
            to: testUser.email,
            subject: "Reset Password",
            text: "Click this link to reset your password",
            html: `<p>You can reset your password by clicking this <a href='${process.env.BACKEND_URL || 'http://api.komic.gr'}/users/restorePassword/${token}'>link</a></p><i>This link will be active for 5 minutes</i>`
        }

        const stubGetByEmail = sinon.stub(userServiceDouble, "getByEmail").callsFake(() => Promise.resolve(testUser));
        const stubSendEmail = sinon.stub(nodeMailerWrapperDouble, "sendEmail").callsFake(() => {});
        const spyJWT = sinon.spy(jwt, "sign");

        const handler = handleSendEmailRequest(request, response, userServiceDouble, nodeMailerWrapperDouble, jwt);
        const sendEmailResponse = await handler;

        stubGetByEmail.restore();
        stubSendEmail.restore();
        spyJWT.restore();

        expect(sendEmailResponse).to.equal(true);
        expect(stubGetByEmail.calledOnceWith(testUser.email)).to.be.true;
        expect(spyJWT.calledAfter(stubGetByEmail)).to.be.true;
        expect(spyJWT.calledBefore(stubSendEmail)).to.be.true;
        expect(spyJWT.calledOnce).to.be.true;
        expect(stubSendEmail.calledAfter(stubGetByEmail)).to.be.true;
        expect(stubSendEmail.calledOnceWith(mailOptions)).to.be.true; 
    });
    it('should throw an error if the user service throws an error', async() => {
        request.body.email = 'arandom@email.com';

        const stubGetByEmail = sinon.stub(userServiceDouble, "getByEmail").throws({ message: "ErrorMessage", stack: "ErrorStack" });
        const spySendEmail = sinon.spy(nodeMailerWrapperDouble, "sendEmail");
        const spyJWT = sinon.spy(jwt, "sign");

        const handler = handleSendEmailRequest(request, response, userServiceDouble, nodeMailerWrapperDouble, jwt);
        
        try {
            await handler;
        } catch (error) {
            expect(error).to.deep.equal({ message: "ErrorMessage", stack: "ErrorStack" });
            stubGetByEmail.restore();
            spyJWT.restore();
            
            expect(stubGetByEmail.calledOnceWith('arandom@email.com')).to.be.true;
            expect(spyJWT.calledOnce).to.be.false;
            expect(spySendEmail.called).to.be.false;
        }
    });
    it('should return false if the mail does not belong to a user', async() => {
        request.body.email = 'arandom@email.com';

        const stubGetByEmail = sinon.stub(userServiceDouble, "getByEmail").callsFake(() => Promise.resolve(null));
        const spySendEmail = sinon.spy(nodeMailerWrapperDouble, "sendEmail");
        const spyJWT = sinon.spy(jwt, "sign");

        const handler = handleSendEmailRequest(request, response, userServiceDouble, nodeMailerWrapperDouble, jwt);
        
        const sendEmailResponse = await handler;

        stubGetByEmail.restore();

        expect(sendEmailResponse).to.equal(false);
        expect(stubGetByEmail.calledOnceWith('arandom@email.com')).to.be.true;
        expect(spyJWT.calledOnce).to.be.false;
        expect(spySendEmail.called).to.be.false;
    });
});