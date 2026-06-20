import { Response } from 'express';

import IUserService from '../../../Application.Services/User/IUserService';
import { UserServiceMOCK } from '../../Mocks/UserServiceMock';
import User from '../../../Domain/Models/User/User';
import Role from '../../../Domain/Models/Role/Role';
import { handleResetPasswordRequest } from '../../../WebApi/Controllers/UserController/index';
import { AuthenticatedRequest } from '../../../Domain/Models/User/AuthenticatedRequest';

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

describe('ResetPasswordRequestHandler', () => {
  let request: Partial<AuthenticatedRequest> = {};
  let response: Response;
  let userService: IUserService;
  const testUser = createTestUser();

  beforeEach(() => {
    request = {
      body: {},
      user: testUser
    };
    userService = new UserServiceMOCK();
  });

  describe('success cases', () => {
    it('should return an object with success property set to true', async () => {
      request.body.newPassword = 'newPassword';
      const stubUservice = vitest
        .spyOn(userService, 'updatePassword')
        .mockReturnValue(Promise.resolve(true));
      const handler = handleResetPasswordRequest(
        request as AuthenticatedRequest,
        response,
        userService
      );
      const resetResponse = await handler;

      expect(resetResponse).to.deep.equal({ success: true });
      expect(stubUservice).toHaveBeenCalledExactlyOnceWith(
        testUser.id,
        request.body.newPassword
      );
    });
  });

  describe('error cases', () => {
    it('should return an object with success property set to false if the user service returns false', async () => {
      request.body.newPassword = 'newPassword';
      const stubUservice = vitest
        .spyOn(userService, 'updatePassword')
        .mockReturnValue(Promise.resolve(false));
      const handler = handleResetPasswordRequest(
        request as AuthenticatedRequest,
        response,
        userService
      );
      const resetResponse = await handler;

      expect(resetResponse).to.deep.equal({ success: false });
      expect(stubUservice).toHaveBeenCalledExactlyOnceWith(
        testUser.id,
        request.body.newPassword
      );
    });
    it('should return an object with success property set to false if the new password is less than 8 characters', async () => {
      request.body.newPassword = 'new';
      const stubUservice = vitest
        .spyOn(userService, 'updatePassword')
        .mockReturnValue(Promise.resolve(false));
      const handler = handleResetPasswordRequest(
        request as AuthenticatedRequest,
        response,
        userService
      );

      try {
        await handler;
      } catch (error) {
        expect(error).to.be.instanceOf(Error);
        expect(error.message).to.equal(
          'A password must have at least 8 characters'
        );
        expect(stubUservice).not.toHaveBeenCalled();
      }
    });
  });
});
