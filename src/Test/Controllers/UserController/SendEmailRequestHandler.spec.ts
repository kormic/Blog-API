import { Response } from 'express';

import { handleSendEmailRequest } from '../../../WebApi/Controllers/UserController/index';
import INodeMailerWrapper from '../../../Helpers/NodeMailer/INodeMailerWrapper';
import IUserService from '../../../Application.Services/User/IUserService';
import { UserServiceMOCK } from '../../Mocks/UserServiceMock';
import User from '../../../Domain/Models/User/User';
import Role from '../../../Domain/Models/Role/Role';
import { getResetMailOptions } from '../../..//WebApi/Controllers/UserController/SendEmailRequestHandler';
import { AuthenticatedRequest } from '../../../Domain/Models/User/AuthenticatedRequest';

class NodeMailerWrapperDouble implements INodeMailerWrapper {
  getTransporter() {
    return null;
  }
  sendEmail() {
    return {};
  }
}

function createTestUser(): User {
  return new User(
    1,
    Role.Human,
    'first_name',
    'last_name',
    'test@test.com',
    'test username',
    'test pass',
    'test job_desc',
    'test address',
    111111111,
    'http://www.someurl.com',
    new Date()
  );
}

describe('SendEmailRequestHandler', () => {
  let request: Partial<AuthenticatedRequest>;
  let response: Response;
  let userServiceDouble: IUserService;
  let nodeMailerWrapperDouble: INodeMailerWrapper;
  const token = 'token';
  const jwt = {
    sign: () => token
  };

  beforeEach(() => {
    request = {
      body: {}
    };
    nodeMailerWrapperDouble = new NodeMailerWrapperDouble();
    userServiceDouble = new UserServiceMOCK();
  });

  it('should return true if the mail has been sent successfully', async () => {
    const testUser = createTestUser();
    request.body.email = testUser.email;

    const stubGetByEmail = vitest
      .spyOn(userServiceDouble, 'getByEmail')
      .mockImplementation(() => Promise.resolve(testUser));
    const stubSendEmail = vitest
      .spyOn(nodeMailerWrapperDouble, 'sendEmail')
      .mockImplementation(() => ({}));
    const spyJWT = vitest.spyOn(jwt, 'sign');

    const handler = handleSendEmailRequest(
      request as AuthenticatedRequest,
      response,
      userServiceDouble,
      nodeMailerWrapperDouble,
      jwt
    );
    const sendEmailResponse = await handler;

    expect(sendEmailResponse).to.equal(true);
    expect(stubGetByEmail).toHaveBeenCalledExactlyOnceWith(testUser.email);
    expect(spyJWT).toHaveBeenCalledAfter(stubGetByEmail);
    expect(spyJWT).toHaveBeenCalledBefore(stubSendEmail);
    expect(spyJWT).toHaveBeenCalledOnce();
    expect(stubSendEmail).toHaveBeenCalledAfter(stubGetByEmail);
    expect(stubSendEmail).toHaveBeenCalledExactlyOnceWith(
      getResetMailOptions(testUser.email, token)
    );
  });
  it('should throw an error if the user service throws an error', async () => {
    request.body.email = 'arandom@email.com';

    const stubGetByEmail = vitest
      .spyOn(userServiceDouble, 'getByEmail')
      .mockImplementation(() => {
        throw { message: 'ErrorMessage', stack: 'ErrorStack' };
      });
    const spySendEmail = vitest.spyOn(nodeMailerWrapperDouble, 'sendEmail');
    const spyJWT = vitest.spyOn(jwt, 'sign');

    const handler = handleSendEmailRequest(
      request as AuthenticatedRequest,
      response,
      userServiceDouble,
      nodeMailerWrapperDouble,
      jwt
    );

    try {
      await handler;
    } catch (error) {
      expect(error).to.deep.equal({
        message: 'ErrorMessage',
        stack: 'ErrorStack'
      });

      expect(stubGetByEmail).toHaveBeenCalledExactlyOnceWith(
        'arandom@email.com'
      );
      expect(spyJWT).not.toHaveBeenCalled();
      expect(spySendEmail).not.toHaveBeenCalled();
    }
  });
  it('should return false if the mail does not belong to a user', async () => {
    request.body.email = 'arandom@email.com';

    const stubGetByEmail = vitest
      .spyOn(userServiceDouble, 'getByEmail')
      .mockImplementation(() => Promise.resolve(null));
    const spySendEmail = vitest.spyOn(nodeMailerWrapperDouble, 'sendEmail');
    const spyJWT = vitest.spyOn(jwt, 'sign');

    const handler = handleSendEmailRequest(
      request as AuthenticatedRequest,
      response,
      userServiceDouble,
      nodeMailerWrapperDouble,
      jwt
    );

    const sendEmailResponse = await handler;

    expect(sendEmailResponse).to.equal(false);
    expect(stubGetByEmail).toHaveBeenCalledExactlyOnceWith('arandom@email.com');
    expect(spyJWT).not.toHaveBeenCalled();
    expect(spySendEmail).not.toHaveBeenCalled();
  });
});
