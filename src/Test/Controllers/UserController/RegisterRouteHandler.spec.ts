import { Response } from 'express';

import { handleRegisterRequest } from '../../../WebApi/Controllers/UserController/index';

import IUserService from '../../../Application.Services/User/IUserService';
import { UserServiceMOCK } from '../../Mocks/UserServiceMock';
import INodeMailerWrapper from '../../../Helpers/NodeMailer/INodeMailerWrapper';

import RegisterUserDTO from '../../../Domain/Dtos/User/RegisterUserDTO';
import User from '../../../Domain/Models/User/User';
import Role from '../../../Domain/Models/Role/Role';
import { getConfirmationMailOptions } from '../../../WebApi/Controllers/UserController/RegisterRouteHandler';
import { AuthenticatedRequest } from '../../../Domain/Models/User/AuthenticatedRequest';
import { QueryResponse } from '../../../Domain/Dtos/QueryResponse';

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

function createRegisterUserDTO(): RegisterUserDTO {
  return {
    first_name: 'first_name',
    last_name: 'last_name',
    email: 'test@test.com',
    username: 'test username',
    password: 'test pass',
    job_desc: 'test job_desc',
    address: 'test address',
    mobile: 111111111
  };
}

function createRegisterUserDTOWithInvalidUsername(): RegisterUserDTO {
  return {
    first_name: 'first_name',
    last_name: 'last_name',
    email: 'test@test.com',
    username: 'te',
    password: 'test pass',
    job_desc: 'test job_desc',
    address: 'test address',
    mobile: 111111111
  };
}

function createRegisterUserDTOWithInvalidPassword(): RegisterUserDTO {
  return {
    first_name: 'first',
    last_name: 'last_name',
    email: 'test@test.com',
    username: 'test username',
    password: 'pass',
    job_desc: 'test job_desc',
    address: 'test address',
    mobile: 111111111
  };
}

class NodeMailerWrapperDouble implements INodeMailerWrapper {
  getTransporter() {
    return null;
  }
  sendEmail() {
    return 'email';
  }
}

describe('RegisterRouteRequestHandler', () => {
  const request: Partial<AuthenticatedRequest> = {};
  let response: Response;
  let userService: IUserService;
  let nodeMailerWrapperDouble: INodeMailerWrapper;
  const token = 'token';
  const jwt = {
    sign: () => token
  };

  beforeEach(() => {
    userService = new UserServiceMOCK();
    nodeMailerWrapperDouble = new NodeMailerWrapperDouble();
  });

  describe('success cases', () => {
    it('should return an object with success property set to true and msg property set to "User registered"', async () => {
      const newUser = createRegisterUserDTO();
      request.body = newUser;
      const testUser = createTestUser();
      const stubGetByUsername = vitest
        .spyOn(userService, 'getByUsername')
        .mockImplementation(() => Promise.resolve(null));
      const stubGetByEmail = vitest
        .spyOn(userService, 'getByEmail')
        .mockImplementation(() => Promise.resolve(null));
      const stubInsertUser = vitest
        .spyOn(userService, 'insertUser')
        .mockImplementation(() =>
          Promise.resolve({ insertId: testUser.id } as QueryResponse)
        );
      const stubSendEmail = vitest
        .spyOn(nodeMailerWrapperDouble, 'sendEmail')
        .mockImplementation(() => ({}));
      const handler = handleRegisterRequest(
        request as AuthenticatedRequest,
        response,
        userService,
        nodeMailerWrapperDouble,
        jwt
      );

      const registerResponse = await handler;

      expect(handler).to.be.instanceOf(Promise);
      expect(registerResponse).to.deep.equal({
        success: true,
        msg: 'User registered',
        userId: testUser.id
      });
      expect(stubGetByUsername).toHaveBeenCalledExactlyOnceWith(
        request.body.username
      );
      expect(stubGetByEmail).toHaveBeenCalledExactlyOnceWith(
        request.body.email
      );
      expect(stubInsertUser).toHaveBeenCalledExactlyOnceWith(request.body);
      expect(stubSendEmail).toHaveBeenCalledExactlyOnceWith(
        getConfirmationMailOptions(newUser, token)
      );
    });
  });

  describe('error cases', () => {
    it('should return an object with success property set to false and msg property set to "Username must have at least 3 characters."', async () => {
      const spyGetByUsername = vitest.spyOn(userService, 'getByUsername');
      const spyGetByEmail = vitest.spyOn(userService, 'getByEmail');
      const spyInsertUser = vitest.spyOn(userService, 'insertUser');
      const spySendEmail = vitest.spyOn(nodeMailerWrapperDouble, 'sendEmail');
      request.body = createRegisterUserDTOWithInvalidUsername();
      const handler = handleRegisterRequest(
        request as AuthenticatedRequest,
        response,
        userService,
        nodeMailerWrapperDouble,
        jwt
      );

      const registerResponse = await handler;

      expect(handler).to.be.instanceOf(Promise);
      expect(registerResponse).to.deep.equal({
        success: false,
        msg: 'Username must have at least 3 characters.'
      });
      expect(spyGetByUsername).not.toHaveBeenCalled();
      expect(spyGetByEmail).not.toHaveBeenCalled();
      expect(spyInsertUser).not.toHaveBeenCalled();
      expect(spySendEmail).not.toHaveBeenCalled();
    });
    it('should return an object with success property set to false and msg property set to "Password must have at least 8 characters."', async () => {
      const spyGetByUsername = vitest.spyOn(userService, 'getByUsername');
      const spyGetByEmail = vitest.spyOn(userService, 'getByEmail');
      const spyInsertUser = vitest.spyOn(userService, 'insertUser');
      const spySendEmail = vitest.spyOn(nodeMailerWrapperDouble, 'sendEmail');
      request.body = createRegisterUserDTOWithInvalidPassword();
      const handler = handleRegisterRequest(
        request as AuthenticatedRequest,
        response,
        userService,
        nodeMailerWrapperDouble,
        jwt
      );

      const registerResponse = await handler;

      expect(handler).to.be.instanceOf(Promise);
      expect(registerResponse).to.deep.equal({
        success: false,
        msg: 'Password must have at least 8 characters.'
      });
      expect(spyGetByUsername).not.toHaveBeenCalled();
      expect(spyGetByEmail).not.toHaveBeenCalled();
      expect(spyInsertUser).not.toHaveBeenCalled();
      expect(spySendEmail).not.toHaveBeenCalled();
    });
    it('should throw an error with a message "This username already exists"', async () => {
      request.body = createRegisterUserDTO();
      const testUser = createTestUser();
      const stubGetByUsername = vitest
        .spyOn(userService, 'getByUsername')
        .mockImplementation(() => Promise.resolve(testUser));
      const spyGetByEmail = vitest.spyOn(userService, 'getByEmail');
      const spyInsertUser = vitest.spyOn(userService, 'insertUser');
      const spySendEmail = vitest.spyOn(nodeMailerWrapperDouble, 'sendEmail');

      try {
        await handleRegisterRequest(
          request as AuthenticatedRequest,
          response,
          userService,
          nodeMailerWrapperDouble,
          jwt
        );
        expect.fail('Expected to throw Error (This username already exists)');
      } catch (error) {
        expect(error).to.deep.equal({
          message: 'This username already exists'
        });
        expect(stubGetByUsername).toHaveBeenCalledExactlyOnceWith(
          request.body.username
        );
        expect(spyGetByEmail).not.toHaveBeenCalled();
        expect(spyInsertUser).not.toHaveBeenCalled();
        expect(spySendEmail).not.toHaveBeenCalled();
      }
    });
    it('should throw an error with message "This email already exists"', async () => {
      request.body = createRegisterUserDTO();
      const testUser = createTestUser();
      const stubGetByUsername = vitest
        .spyOn(userService, 'getByUsername')
        .mockImplementation(() => Promise.resolve(null));
      const stubGetByEmail = vitest
        .spyOn(userService, 'getByEmail')
        .mockImplementation(() => Promise.resolve(testUser));
      const spyInsertUser = vitest.spyOn(userService, 'insertUser');
      const spySendEmail = vitest.spyOn(nodeMailerWrapperDouble, 'sendEmail');

      try {
        await handleRegisterRequest(
          request as AuthenticatedRequest,
          response,
          userService,
          nodeMailerWrapperDouble,
          jwt
        );
        expect.fail('Expected to throw Error (This email already exists)');
      } catch (error) {
        expect(error).to.deep.equal({ message: 'This email already exists' });
        expect(stubGetByUsername).toHaveBeenCalledExactlyOnceWith(
          request.body.username
        );
        expect(stubGetByEmail).toHaveBeenCalledExactlyOnceWith(
          request.body.email
        );
        expect(spyInsertUser).not.toHaveBeenCalled();
        expect(spySendEmail).not.toHaveBeenCalled();
      }
    });
  });
});
