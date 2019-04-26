import "reflect-metadata";
//Test helpers
import * as chai from "chai";
let expect = chai.expect;

import UserService from '../../Application.Services/User/UserService';
import UserRepository from '../../DataAccess/Sql/Repositories/User/UserRepository';
import User from "../../Domain/Models/User/User";

import Role from "../../Domain/Models/Role/Role";
import Post from "../../Domain/Models/Post/Post";

var pool: any;
var connection: any;
var userService: UserService;

describe.skip("User Service", () => {
    // beforeEach((done) => {
        // pool = mysql.createPool({
        //     connectionLimit: 10,
        //     host: 'localhost',
        //     user: 'komic',
        //     password: 'komic@komicgr',
        //     database: 'komicgr_test'
        // });

        // pool.getConnection()
        //     .then(connection => {
        //             connection = connection;
        //             connection.query(mysql.format("DELETE FROM users", [])).then(result => {
        //             done();
        //         });
        //     }).catch((err:MysqlError) => {
        //         console.log("Failed connecting to the database. Have you started the mariadb service? Fatal: ", err.fatal);
        //         done();
        //     })
    // });

    it("should return a Promise<User[]> correctly when calling getAll", (done) => {   
        // let testUserId1 = 1;
        // let testUserId2 = 2;
        // let user1 = createTestUserWithId(testUserId1);
        // let user2 = createTestUserWithId(testUserId2);

        // // let userRepository = new UserRepository(uow.object);
        // let userRepositoryMock = TypeMoq.Mock.ofType<UserRepository>();
        // //Take a more thorough look at this
        // userRepositoryMock.setup(uRMock => uRMock.getAll()).returns(() => Promise.resolve([user1, user2]));
        // // userRepositoryMock.setup(uRMock => uRMock.getAll()).returns(() => Promise.resolve( Promise.resolve( [createTestUser(1), createTestUser(2)]) ));

        // userService = new UserService(userRepositoryMock.object);

        // userService.getAll().then((users: User[]) => {
        //     userRepositoryMock.verify(uRMock => uRMock.getAll(), TypeMoq.Times.once());
        //     expect(users.length).to.equal(2);
        //     expect(users[0]).to.be.instanceOf(User);
        //     expect(users[1]).to.be.instanceOf(User);
        //     expect(users[0]).to.deep.equal(user1);
        //     expect(users[1]).to.deep.equal(user2);
            done();
        // });
        /*
            OLD ATTEMPTS
            LEAVE THEM HERE FOR A WHILE
        */

        // pool.getConnection()
        //     .then(connection => {
        // let queries = [];
        // for(let i = 0; i < 5; i++) {
        //     let testUser: RegisterUserDTO = createTestUser(i);

        //     let sql = `INSERT INTO users (first_name, last_name, email, username, password, job_desc, address, mobile, registration_date) values (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

        //     let inserts = [testUser.first_name, testUser.last_name, testUser.email, testUser.username, testUser.password, testUser.job_desc, testUser.address, testUser.mobile, new Date()];

        //     sql = mysql.format(sql, inserts);

        //     queries.push(connection.query(sql));
        // }

        // Promise.all(queries).then(result => {
        //     userService.getAll().then(userArray => {
        //         expect(userArray.length).to.equal(5);
        //         done();
        //     });
        // });
        // let promise = userService.getAll();
        // expect(promise).to.be.a('object');
        // expect(promise.then).to.be.a('function');     
        // });
        // pool = mysql.createPool({
        //     connectionLimit: 10,
        //     host: 'localhost',
        //     user: 'komic',
        //     password: 'komic@komicgr',
        //     database: 'komicgr_test'
        // });
    });

    it("should return a Promise<User> correctly when calling getById", (done) => {
        // let testUserId1 = 1;
        // let user1 = createTestUserWithId(testUserId1);

        // let userRepositoryMock = TypeMoq.Mock.ofType<UserRepository>();
        
        // userRepositoryMock.setup(uRMock => uRMock.getById(testUserId1)).returns(() => Promise.resolve(user1));
        // userService = new UserService(userRepositoryMock.object);

        // userService.getById(testUserId1).then((user: User) => {
        //     userRepositoryMock.verify(urMock => urMock.getById(TypeMoq.It.isValue(testUserId1)), TypeMoq.Times.once());
        //     expect(user).to.deep.equal(user1);
            done();
        // });
    });

    it("should return a Promise<User> correctly when calling getUserByPostId", (done) => {
        // let testUserId1 = 1;
        // let user1 = createTestUserWithId(testUserId1);

        // let demoPost = new Post(1, "testUser's post", "short body", "full body", 5, testUserId1, Date.now.toString(), "imageUrl");

        // let userRepositoryMock = TypeMoq.Mock.ofType<UserRepository>();
        
        // userRepositoryMock.setup(uRMock => uRMock.getUserByPostId(demoPost.user_id)).returns(() => Promise.resolve(user1));
        // userService = new UserService(userRepositoryMock.object);

        // userService.getUserByPostId(testUserId1).then((user: User) => {
        //     userRepositoryMock.verify(urMock => urMock.getUserByPostId(TypeMoq.It.isValue(demoPost.user_id)), TypeMoq.Times.once());
        //     expect(user).to.deep.equal(user1);
            done();
        // });
    });

    it("should return a Promise<User> correctly when calling getByUsername", (done) => {
        // let testUserId1 = 1;
        // let user1 = createTestUserWithId(testUserId1);

        // let userRepositoryMock = TypeMoq.Mock.ofType<UserRepository>();

        // userRepositoryMock.setup(uRMock => uRMock.getByUsername(user1.username)).returns(() => Promise.resolve(user1));
        // userService = new UserService(userRepositoryMock.object);

        // userService.getByUsername(user1.username).then((user: User) => {
        //     userRepositoryMock.verify(urMock => urMock.getByUsername(TypeMoq.It.isValue(user1.username)), TypeMoq.Times.once());
        //     expect(user).to.deep.equal(user1);
            done();
        // });
    });

    it("should return a Promise<User> correctly when calling getByEmail", (done) => {
        // let testUserId1 = 1;
        // let user1 = createTestUserWithId(testUserId1);

        // let userRepositoryMock = TypeMoq.Mock.ofType<UserRepository>();

        // userRepositoryMock.setup(uRMock => uRMock.getByEmail(user1.email)).returns(() => Promise.resolve(user1));
        // userService = new UserService(userRepositoryMock.object);

        // userService.getByEmail(user1.email).then((user: User) => {
        //     userRepositoryMock.verify(urMock => urMock.getByEmail(TypeMoq.It.isValue(user1.email)), TypeMoq.Times.once());
        //     expect(user).to.deep.equal(user1);
            done();
        // });
    });

    it('should return a Promise<boolean> correctly when calling setConfirmedEMail', (done) => {
        // let testUserId1 = 1;
        // let user1 = createTestUserWithId(testUserId1);
        // let userRepositoryMock = TypeMoq.Mock.ofType<UserRepository>();
        // userRepositoryMock.setup(uRMock => uRMock.setConfirmedEmail(user1.Id, true)).returns(() => Promise.resolve(true));
        // userService = new UserService(userRepositoryMock.object);
        // userService.setConfirmedEmail(user1.Id, true).then(confirmed => {
        //     userRepositoryMock.verify(urMock => urMock.setConfirmedEmail(TypeMoq.It.isValue(user1.Id), TypeMoq.It.isValue(true)), TypeMoq.Times.once());
        //     expect(confirmed).to.be.true;
            done();
        // })
    })

    it("should return a Promise<boolean> correctly when calling setImageUrl", (done) => {
        // let testUserId1 = 1;
        // let user1 = createTestUserWithId(testUserId1);
        // let profileImageUrl = "http://www.someurl.com";

        // let userRepositoryMock = TypeMoq.Mock.ofType<UserRepository>();

        // userRepositoryMock.setup(uRMock => uRMock.setProfileImageUrl(user1.Id, profileImageUrl)).returns(() => Promise.resolve(true));
        // userService = new UserService(userRepositoryMock.object);

        // userService.setProfileImageUrl(user1.Id, profileImageUrl).then((updated: boolean) => {
        //     userRepositoryMock.verify(urMock => urMock.setProfileImageUrl(TypeMoq.It.isValue(user1.Id), TypeMoq.It.isValue(profileImageUrl)), TypeMoq.Times.once());
        //     expect(updated).to.be.true;
            done();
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