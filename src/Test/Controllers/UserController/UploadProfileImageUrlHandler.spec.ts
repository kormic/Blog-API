import { Response } from 'express';

import { handleUploadProfileImageUrlRequest } from '../../../WebApi/Controllers/UserController/index';
import IUserService from '../../../Application.Services/User/IUserService';
import { UserServiceMOCK } from '../../Mocks/UserServiceMock';
import User from '../../../Domain/Models/User/User';
import { AuthenticatedRequest } from '../../../Domain/Models/User/AuthenticatedRequest';

describe('UploadProfileImageUrlHandler', () => {
  let userServiceMock: IUserService;
  let response: Partial<Response>;
  let request: Partial<AuthenticatedRequest>;

  beforeEach(() => {
    request = {
      body: {
        username: 'username',
        password: 'password'
      },
      params: {},
      user: {
        id: 1
      } as User
    };
    userServiceMock = new UserServiceMOCK();
  });

  it('should return an object with success property true and msg "Profile Image Url added succesfully"', async () => {
    const stubSetProfileImageUrl = vitest
      .spyOn(userServiceMock, 'setProfileImageUrl')
      .mockImplementation(() => Promise.resolve(true));

    const handler = handleUploadProfileImageUrlRequest(
      request as AuthenticatedRequest,
      response as Response,
      userServiceMock
    );
    const updated = await handler;
    expect(handler).to.be.instanceOf(Promise);
    expect(updated).to.deep.equal({
      success: true,
      msg: 'Profile Image Url added succesfully'
    });
  });

  it('should return an object with success property fale and msg "Profile Image Url added succesfully"', async () => {
    const stubSetProfileImageUrl = vitest
      .spyOn(userServiceMock, 'setProfileImageUrl')
      .mockImplementation(() => Promise.resolve(false));

    const handler = handleUploadProfileImageUrlRequest(
      request as AuthenticatedRequest,
      response as Response,
      userServiceMock
    );
    const updated = await handler;
    expect(handler).to.be.instanceOf(Promise);
    expect(updated).to.deep.equal({
      success: false,
      msg: 'Profile Image Url added succesfully'
    });
  });
});
