import { injectable, Container } from "inversify";
import TYPES from "../../Helpers/DI/Types";

import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;



import UserService from '../../Application.Services/User/UserService';
import IUserRepository from "../../DataAccess/Sql/Repositories/User/IUserRepository";

import User from "../../Domain/Models/User/User";
import Role from "../../Domain/Models/Role/Role";

@injectable()
class UserRepositoryMock implements IUserRepository {
    getAll(): Promise<any> {
        throw new Error("Method not implemented.");
    }    
    getById(id: number): Promise<any> {
        throw new Error("Method not implemented.");
    }
    getByUsername(username: string): Promise<any> {
        throw new Error("Method not implemented.");
    }
    getByEmail(email: string): Promise<any> {
        throw new Error("Method not implemented.");
    }
    getUserByPostId(postId: number): Promise<any> {
        throw new Error("Method not implemented.");
    }
    insertUser(user: import("../../Domain/Dtos/User/RegisterUserDTO").default): Promise<any> {
        throw new Error("Method not implemented.");
    }
    setConfirmedEmail(userId: number, confirmed: boolean): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    setProfileImageUrl(userId: number, profileImageUrl: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
}

describe("User Service", () => {
    let userService: UserService;
    let userRepositoryMock: IUserRepository;
    let container: Container;

    beforeEach(() => {
        container = new Container();
        container.bind<IUserRepository>(TYPES.IUserRepository).to(UserRepositoryMock);
        userRepositoryMock = container.get(TYPES.IUserRepository);
        userService = new UserService(userRepositoryMock);
    });

    it("should return a Promise<User[]> correctly when calling getAll", async() => {   
        const testUserId1 = 1;
        const testUserId2 = 2;
        const user1 = createTestUserWithId(testUserId1);
        const user2 = createTestUserWithId(testUserId2);
        const testUsers = [user1, user2];

        const stubHandler = sinon.stub(userRepositoryMock, "getAll").callsFake(() => {
            return Promise.resolve(testUsers);
        });

        const users: User[] = await userService.getAll();
        expect(testUsers).to.deep.equal(users);
        //     userRepositoryMock.verify(uRMock => uRMock.getAll(), TypeMoq.Times.once());
        //     expect(users.length).to.equal(2);
        //     expect(users[0]).to.be.instanceOf(User);
        //     expect(users[1]).to.be.instanceOf(User);
        //     expect(users[0]).to.deep.equal(user1);
        //     expect(users[1]).to.deep.equal(user2);
        // });
    });

    it.skip("should return a Promise<User> correctly when calling getById", () => {
        // let testUserId1 = 1;
        // let user1 = createTestUserWithId(testUserId1);

        // let userRepositoryMock = TypeMoq.Mock.ofType<UserRepository>();
        
        // userRepositoryMock.setup(uRMock => uRMock.getById(testUserId1)).returns(() => Promise.resolve(user1));
        // userService = new UserService(userRepositoryMock.object);

        // userService.getById(testUserId1).then((user: User) => {
        //     userRepositoryMock.verify(urMock => urMock.getById(TypeMoq.It.isValue(testUserId1)), TypeMoq.Times.once());
        //     expect(user).to.deep.equal(user1);
        // });
    });

    it.skip("should return a Promise<User> correctly when calling getUserByPostId", () => {
        // let testUserId1 = 1;
        // let user1 = createTestUserWithId(testUserId1);

        // let demoPost = new Post(1, "testUser's post", "short body", "full body", 5, testUserId1, Date.now.toString(), "imageUrl");

        // let userRepositoryMock = TypeMoq.Mock.ofType<UserRepository>();
        
        // userRepositoryMock.setup(uRMock => uRMock.getUserByPostId(demoPost.user_id)).returns(() => Promise.resolve(user1));
        // userService = new UserService(userRepositoryMock.object);

        // userService.getUserByPostId(testUserId1).then((user: User) => {
        //     userRepositoryMock.verify(urMock => urMock.getUserByPostId(TypeMoq.It.isValue(demoPost.user_id)), TypeMoq.Times.once());
        //     expect(user).to.deep.equal(user1);
        // });
    });

    it.skip("should return a Promise<User> correctly when calling getByUsername", () => {
        // let testUserId1 = 1;
        // let user1 = createTestUserWithId(testUserId1);

        // let userRepositoryMock = TypeMoq.Mock.ofType<UserRepository>();

        // userRepositoryMock.setup(uRMock => uRMock.getByUsername(user1.username)).returns(() => Promise.resolve(user1));
        // userService = new UserService(userRepositoryMock.object);

        // userService.getByUsername(user1.username).then((user: User) => {
        //     userRepositoryMock.verify(urMock => urMock.getByUsername(TypeMoq.It.isValue(user1.username)), TypeMoq.Times.once());
        //     expect(user).to.deep.equal(user1);
        // });
    });

    it.skip("should return a Promise<User> correctly when calling getByEmail", () => {
        // let testUserId1 = 1;
        // let user1 = createTestUserWithId(testUserId1);

        // let userRepositoryMock = TypeMoq.Mock.ofType<UserRepository>();

        // userRepositoryMock.setup(uRMock => uRMock.getByEmail(user1.email)).returns(() => Promise.resolve(user1));
        // userService = new UserService(userRepositoryMock.object);

        // userService.getByEmail(user1.email).then((user: User) => {
        //     userRepositoryMock.verify(urMock => urMock.getByEmail(TypeMoq.It.isValue(user1.email)), TypeMoq.Times.once());
        //     expect(user).to.deep.equal(user1);
        // });
    });

    it.skip('should return a Promise<boolean> correctly when calling setConfirmedEMail', () => {
        // let testUserId1 = 1;
        // let user1 = createTestUserWithId(testUserId1);
        // let userRepositoryMock = TypeMoq.Mock.ofType<UserRepository>();
        // userRepositoryMock.setup(uRMock => uRMock.setConfirmedEmail(user1.Id, true)).returns(() => Promise.resolve(true));
        // userService = new UserService(userRepositoryMock.object);
        // userService.setConfirmedEmail(user1.Id, true).then(confirmed => {
        //     userRepositoryMock.verify(urMock => urMock.setConfirmedEmail(TypeMoq.It.isValue(user1.Id), TypeMoq.It.isValue(true)), TypeMoq.Times.once());
        //     expect(confirmed).to.be.true;
        // })
    })

    it.skip("should return a Promise<boolean> correctly when calling setImageUrl", () => {
        // let testUserId1 = 1;
        // let user1 = createTestUserWithId(testUserId1);
        // let profileImageUrl = "http://www.someurl.com";

        // let userRepositoryMock = TypeMoq.Mock.ofType<UserRepository>();

        // userRepositoryMock.setup(uRMock => uRMock.setProfileImageUrl(user1.Id, profileImageUrl)).returns(() => Promise.resolve(true));
        // userService = new UserService(userRepositoryMock.object);

        // userService.setProfileImageUrl(user1.Id, profileImageUrl).then((updated: boolean) => {
        //     userRepositoryMock.verify(urMock => urMock.setProfileImageUrl(TypeMoq.It.isValue(user1.Id), TypeMoq.It.isValue(profileImageUrl)), TypeMoq.Times.once());
        //     expect(updated).to.be.true;
        // });
    });
});

function createTestUserWithId(id: number): User {
    return new User(
        id,
        Role.Human,
        "Test First Name",
        "Test Last Name",
        "test" + id + "@test.com",
        "test_username_" + id,
        "test_pass",
        "test job_desc",
        "test address",
        11111111,
        "http://www.someurl.com",
        new Date()
    )
}