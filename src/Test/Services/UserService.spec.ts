import { injectable, Container } from 'inversify';
import TYPES from '../../Helpers/DI/Types';

import { Request, Response } from 'express';

import UserService from '../../Application.Services/User/UserService';
import IUserRepository from '../../DataAccess/Sql/Repositories/User/IUserRepository';

import User from '../../Domain/Models/User/User';
import Role from '../../Domain/Models/Role/Role';
import { QueryResponse } from '../../Domain/Dtos/QueryResponse';
import RegisterUserDTO from '../../Domain/Dtos/User/RegisterUserDTO';
import BcryptService from '../../Helpers/Bcryptjs/BcryptService';

function createTestUserWithId(id: number): User {
  return new User(
    id,
    Role.Human,
    'Test First Name',
    'Test Last Name',
    'test' + id + '@test.com',
    'test_username_' + id,
    'test_pass',
    'test job_desc',
    'test address',
    11111111,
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

@injectable()
class UserRepositoryMock implements IUserRepository {
  getAll(): Promise<any> {
    throw new Error('Method not implemented.');
  }
  getById(id: number): Promise<any> {
    throw new Error('Method not implemented.');
  }
  getByUsername(username: string): Promise<any> {
    throw new Error('Method not implemented.');
  }
  getByEmail(email: string): Promise<any> {
    throw new Error('Method not implemented.');
  }
  getUserByPostId(postId: number): Promise<any> {
    throw new Error('Method not implemented.');
  }
  insertUser(
    user: import('../../Domain/Dtos/User/RegisterUserDTO').default
  ): Promise<any> {
    throw new Error('Method not implemented.');
  }
  setConfirmedEmail(userId: number, confirmed: boolean): Promise<boolean> {
    throw new Error('Method not implemented.');
  }
  setProfileImageUrl(
    userId: number,
    profileImageUrl: string
  ): Promise<boolean> {
    throw new Error('Method not implemented.');
  }
  updatePassword(userId: number, newPassword: string): Promise<boolean> {
    throw new Error('Method not implemented.');
  }
}

describe('User Service', () => {
  let userService: UserService;
  let userRepositoryMock: IUserRepository;
  let bcryptService: BcryptService;
  let container: Container;
  const testUserId1 = 1;
  let user1: User;
  let request: Request;

  beforeEach(() => {
    container = new Container();
    container
      .bind<IUserRepository>(TYPES.IUserRepository)
      .to(UserRepositoryMock);
    container.bind<BcryptService>(TYPES.BcryptService).to(BcryptService);
    userRepositoryMock = container.get(TYPES.IUserRepository);
    bcryptService = container.get(TYPES.BcryptService);
    userService = new UserService(userRepositoryMock, bcryptService);
    user1 = createTestUserWithId(testUserId1);
  });

  it('should return a Promise with an array of users, when calling getAll', async () => {
    const testUserId2 = 2;
    const user2 = createTestUserWithId(testUserId2);
    const testUsers = [user1, user2];

    const stubHandler = vitest
      .spyOn(userRepositoryMock, 'getAll')
      .mockImplementation(() => {
        return Promise.resolve(testUsers);
      });

    const users: User[] = await userService.getAll();

    expect(stubHandler).toHaveBeenCalledOnce();
    expect(users).to.deep.equal(testUsers);
    expect(users.length).to.equal(testUsers.length);
    expect(users[0]).to.be.instanceOf(User);
    // Maybe test if then and catch are functions to test if it is actually a promise
  });

  it('should return a Promise with an array of users, when calling getById', async () => {
    const stubHandler = vitest
      .spyOn(userRepositoryMock, 'getById')
      .mockImplementation(() => {
        return Promise.resolve(user1);
      });

    const user: User = await userService.getById(user1.id);
    expect(user).to.deep.equal(user1);
    expect(stubHandler).toHaveBeenCalledExactlyOnceWith(testUserId1);
  });

  it('should return a Promise with a user, when calling getUserByPostId', async () => {
    const demoPostId = 1;

    const stubHandler = vitest
      .spyOn(userRepositoryMock, 'getUserByPostId')
      .mockImplementation(() => {
        return Promise.resolve(user1);
      });

    const user = await userService.getUserByPostId(demoPostId);
    expect(user).to.deep.equal(user1);
    expect(stubHandler).toHaveBeenCalledExactlyOnceWith(demoPostId);
  });

  it('should return a Promise with a user, when calling getByUsername', async () => {
    const stubHandler = vitest
      .spyOn(userRepositoryMock, 'getByUsername')
      .mockImplementation(() => {
        return Promise.resolve(user1);
      });

    const user = await userService.getByUsername(user1.username);
    expect(user).to.deep.equal(user1);
    expect(stubHandler).toHaveBeenCalledExactlyOnceWith(user1.username);
  });

  it('should return a Promise with a user, when calling getByEmail', async () => {
    const stubHandler = vitest
      .spyOn(userRepositoryMock, 'getByEmail')
      .mockImplementation(() => {
        return Promise.resolve(user1);
      });

    const user = await userService.getByEmail(user1.email);
    expect(user).to.deep.equal(user1);
    expect(stubHandler).toHaveBeenCalledExactlyOnceWith(user1.email);
  });

  it('should return a Promise with a boolean, when calling setConfirmedEMail', async () => {
    const stubHandler = vitest
      .spyOn(userRepositoryMock, 'setConfirmedEmail')
      .mockImplementation(() => {
        return Promise.resolve(true);
      });

    const confirmed = await userService.setConfirmedEmail(user1.id, true);
    expect(confirmed).to.be.true;
    expect(stubHandler).toHaveBeenCalledExactlyOnceWith(user1.id, true);
  });

  it('should return a Promise with a boolean, correctly when calling setImageUrl', async () => {
    const profileImageUrl = 'http://www.someurl.com';

    const stubHandler = vitest
      .spyOn(userRepositoryMock, 'setProfileImageUrl')
      .mockImplementation(() => {
        return Promise.resolve(true);
      });

    const updated = await userService.setProfileImageUrl(
      user1.id,
      profileImageUrl
    );
    expect(updated).to.be.true;
    expect(stubHandler).toHaveBeenCalledExactlyOnceWith(
      user1.id,
      profileImageUrl
    );
  });

  it('should return a Promise with a boolean, correctly when calling updatePassword', async () => {
    const newPassword = 'newPassword';

    const stubHandler = vitest
      .spyOn(userRepositoryMock, 'updatePassword')
      .mockImplementation(() => {
        return Promise.resolve(true);
      });

    const updated = await userService.updatePassword(user1.id, newPassword);
    expect(updated).to.be.true;
    expect(stubHandler).toHaveBeenCalledExactlyOnceWith(user1.id, newPassword);
  });

  it('should return a Promise with a QueryResponse, correctly when calling inserUser', async () => {
    const registerUserDto = createRegisterUserDTO();
    const notHashedPassword = registerUserDto.password;
    const queryResponse: QueryResponse = {
      fieldCount: 0,
      affectedRows: 1,
      insertId: 1,
      serverStatus: 0,
      warningCount: 0,
      message: '',
      protocol41: true,
      changedRows: 1
    };
    const salt = 'salt';
    const hashkey = 'hashkey';

    const stubHandler = vitest
      .spyOn(userRepositoryMock, 'insertUser')
      .mockImplementation(() => {
        return Promise.resolve(queryResponse);
      });
    const stubSalt = vitest
      .spyOn(BcryptService, 'generateSalt')
      .mockReturnValue(Promise.resolve(salt));
    const stubHash = vitest
      .spyOn(BcryptService, 'createHashKey')
      .mockReturnValue(Promise.resolve(hashkey));

    const inserted = await userService.insertUser(registerUserDto);
    expect(inserted.insertId).to.equal(queryResponse.insertId);
    expect(stubSalt).toHaveBeenCalledExactlyOnceWith(10);
    expect(stubHash).toHaveBeenCalledAfter(stubSalt);
    expect(stubHash).toHaveBeenCalledExactlyOnceWith(notHashedPassword, salt);
    expect(registerUserDto.password).to.not.equal(notHashedPassword);
  });

  it('should return a Promise with a value of true, when calling comparePassword', async () => {
    const password = 'password';
    const hashKey = 'hashKey';

    const stubCompare = vitest
      .spyOn(BcryptService, 'comparePassword')
      .mockReturnValue(Promise.resolve(true));

    const isMatch = await userService.comparePassword(password, hashKey);
    expect(stubCompare).toHaveBeenCalledExactlyOnceWith(password, hashKey);
    expect(isMatch).to.equal(true);
  });

  it('should return a Promise with a value of false, when calling comparePassword', async () => {
    const password = 'password';
    const hashKey = 'hashKey';

    const stubCompare = vitest
      .spyOn(BcryptService, 'comparePassword')
      .mockReturnValue(Promise.resolve(false));

    const isMatch = await userService.comparePassword(password, hashKey);
    expect(stubCompare).toHaveBeenCalledExactlyOnceWith(password, hashKey);
    expect(isMatch).to.equal(false);
  });
});
