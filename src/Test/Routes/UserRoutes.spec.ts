import { Request, Response } from 'express';
import sinon from 'sinon';
import chai from 'chai';
const expect = chai.expect;

import { Container, injectable } from "inversify";
import TYPES from "../../Helpers/DI/Types";

import * as UserHandlers from "../../WebApi/Controllers/UserController";
import { UserRoute } from '../../WebApi/Routes/User/UserRoutes';

import { UserServiceMOCK } from '../Mocks/UserServiceMock';
import IUserService from "../../Application.Services/User/IUserService";
import INodeMailerWrapper from '../../Helpers/NodeMailer/INodeMailerWrapper';

import User from '../../Domain/Models/User/User';
import Role from '../../Domain/Models/Role/Role';
import MailOptions from '../../Domain/Dtos/MailOptionsDTO';
import ProfileUserResponseDTO from "../../Domain/Dtos/User/ProfileUserResponseDTO";
import RegisterUserDTO from '../../Domain/Dtos/User/RegisterUserDTO';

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

function createTestProfileUserResponseDTO(): ProfileUserResponseDTO {
    return {
        id: 1,
        role: Role.Human,
        first_name: "vasdv",
        last_name: "vsdvs",
        email: "cscs@csdcs.cds",
        username: "tergse",
        job_desc: "afaaf",
        address: "1111",
        mobile: 11111111,
        profile_image_url: "",
        registration_date: ""
    }
}

function createRegisterUserDTO(): RegisterUserDTO {
    let registerUserDTO = {
        "first_name": "test",
        "last_name": "test last",
        "email": "test@test.com",
        "username": "test username",
        "password": "test pass",
        "job_desc": "test job_desc",
        "address": "test address",
        "mobile": 111111111
    };
    return registerUserDTO;
}

@injectable()
class NodeMailerWrapperDouble implements INodeMailerWrapper {
    getTransporter(): any { return null; }
    sendEmail(mailOptions: MailOptions) { }
}

describe('User Routes', () => {
    let userService: IUserService;
    let nodeMailerWrapper: INodeMailerWrapper;
    let jwt: () => {};
    let userRoute: UserRoute;
    let container: Container;
    let request: Partial<Request> = {};
    let response: Partial<Response> = {
        send: (body?: any) => body,
        status: () => ({} as Response),
        redirect: () => { }
    };

    beforeEach(() => {
        container = new Container();
        container.bind<IUserService>(TYPES.IUserService).to(UserServiceMOCK);
        container.bind<any>(TYPES.JWT).toConstantValue({ sign: () => { } });
        jwt = container.get(TYPES.JWT);
        userService = container.get(TYPES.IUserService);
        nodeMailerWrapper = new NodeMailerWrapperDouble();
        userRoute = new UserRoute(userService, nodeMailerWrapper, jwt, {}, {}, {});
    });

    describe('/ route', () => {
        it('should return a response with an array with each user\'s profile response', async () => {
            const user1 = createTestUser();
            const testUsers = [user1]
            const stubHandler = sinon.stub(UserHandlers, "handleGetAllUsersRequest").callsFake(() => Promise.resolve(User.toProfileResponseArray(testUsers)));
            const spySend = sinon.spy(response, "send");

            await userRoute.getAllUsers(request as Request, response as Response);

            stubHandler.restore();
            spySend.restore();
            expect(stubHandler.calledOnceWith(request, response, userService)).to.be.true;
            expect(spySend.calledOnceWith(User.toProfileResponseArray(testUsers))).to.be.true;
        });
    });

    describe('/:id route', () => {
        it('should return a response with the matching user\'s profile response', async () => {
            const testUser1 = createTestUser();
            const stubHandler = sinon.stub(UserHandlers, "handleGetUserById").callsFake(() => {
                return Promise.resolve(User.toProfileResponse(testUser1));
            })
            const spySend = sinon.spy(response, "send");
            const execute = await userRoute.getUserById(request as Request, response as Response);

            stubHandler.restore();
            spySend.restore();
            expect(stubHandler.calledOnceWith(request as Request, response as Response, userService)).to.be.true;
            expect(spySend.calledOnceWith(User.toProfileResponse(testUser1))).to.be.true;
        });
    });

    describe('/byPostId route', () => {
        it('should return a response with success property true and user property with the user\'s profile if a user has been found by the handler', async () => {
            const user = createTestUser();
            const stubHandler = sinon.stub(UserHandlers, "handelGetUserByPostId").callsFake(() => {
                return Promise.resolve({ success: true, user: User.toProfileResponse(user) });
            })
            const spySend = sinon.spy(response, "send");
            const execute = await userRoute.getUserByPostId(request as Request, response as Response);

            stubHandler.restore();
            spySend.restore();
            expect(stubHandler.calledOnceWith(request as Request, response as Response, userService)).to.be.true;
            expect(spySend.calledOnceWith({ success: true, user: User.toProfileResponse(user) })).to.be.true;
        });
    });

    describe('/register route', () => {
        describe('error cases', () => {
            it('should return a response with success property false and msg Username must have at least 3 characters, if the username in the request is less than 3 characters', async () => {
                const registerUserDTO = createRegisterUserDTO();
                const stubHandler = sinon.stub(UserHandlers, "handleRegisterRequest").callsFake(() => {
                    return Promise.resolve({ success: false, msg: "Username must have at least 3 characters" });
                })
                const spySend = sinon.spy(response, "send");
                const execute = await userRoute.registerUser(request as Request, response as Response);

                stubHandler.restore();
                spySend.restore();
                expect(stubHandler.calledOnceWith(request as Request, response as Response, userService)).to.be.true;
                expect(spySend.calledOnceWith({ success: false, msg: "Username must have at least 3 characters" })).to.be.true;
            });
            it('should return a response with success property false and msg password must have have at least 8 characters, if the password in the request is less than 8 characters', async () => {
                const registerUserDTO = createRegisterUserDTO();
                const stubHandler = sinon.stub(UserHandlers, "handleRegisterRequest").callsFake(() => {
                    return Promise.resolve({ success: false, msg: "password must have have at least 8 characters" });
                })
                const spySend = sinon.spy(response, "send");
                const execute = await userRoute.registerUser(request as Request, response as Response);

                stubHandler.restore();
                spySend.restore();
                expect(stubHandler.calledOnceWith(request, response, userService)).to.be.true;
                expect(spySend.calledOnceWith({ success: false, msg: "password must have have at least 8 characters" })).to.be.true;
            });
            it('it should return a response with success property false and msg property username exists, if the username already exists', async () => {
                const registerUserDTO = createRegisterUserDTO();
                const stubHandler = sinon.stub(UserHandlers, "handleRegisterRequest").callsFake(() => {
                    return Promise.resolve({ success: false, msg: "username exists" });
                })
                const spySend = sinon.spy(response, "send");
                const execute = await userRoute.registerUser(request as Request, response as Response);

                stubHandler.restore();
                spySend.restore();
                expect(stubHandler.calledOnceWith(request, response, userService)).to.be.true;
                expect(spySend.calledOnceWith({ success: false, msg: "username exists" })).to.be.true;
            });
            it('it should return a response with success property false and msg property email exists, if the email already exists', async () => {
                const registerUserDTO = createRegisterUserDTO();
                const stubHandler = sinon.stub(UserHandlers, "handleRegisterRequest").callsFake(() => {
                    return Promise.resolve({ success: false, msg: "email exists" });
                })
                const spySend = sinon.spy(response, "send");
                const execute = await userRoute.registerUser(request as Request, response as Response);

                stubHandler.restore();
                spySend.restore();
                expect(stubHandler.calledOnceWith(request, response, userService)).to.be.true;
                expect(spySend.calledOnceWith({ success: false, msg: "email exists" })).to.be.true;
            });
        });
        describe('success cases', () => {
            it('should return a response with success property true and msg "User registered" and the insertId as userId, when the registration is succeeded', async () => {
                const registerUserDTO = createRegisterUserDTO();
                const stubHandler = sinon.stub(UserHandlers, "handleRegisterRequest").callsFake(() => {
                    return Promise.resolve({ success: true, msg: "User registered", insertId: 1 });
                })
                const spySend = sinon.spy(response, "send");
                const execute = await userRoute.registerUser(request as Request, response as Response);

                stubHandler.restore();
                spySend.restore();
                expect(stubHandler.calledOnceWith(request, response, userService)).to.be.true;
                expect(spySend.calledOnceWith({ success: true, msg: "User registered", insertId: 1 })).to.be.true;

            });
            // it('should send a confirmation email after a succesful registration', () => {
            // let registerUserDTO = createRegisterUserDTO();
            // let result = {
            //     insertId: 1
            // }
            // let stubUsername = sinon.stub(mockUserService, "getByUsername").callsFake(() => {
            //     return Promise.resolve(null);
            // });
            // let stubEmail = sinon.stub(mockUserService, "getByEmail").callsFake(() => {
            //     return Promise.resolve(null);
            // });
            // let stubInsertUserId = sinon.stub(mockUserService, "insertUser").callsFake(() => {
            //     return Promise.resolve(result);
            // });
            // let mailOptions:MailOptions = {
            //     from: "",
            //     to: "",
            //     subject: "",
            //     text: "",
            //     html: ""
            // }
            // let stubNodeMailerWrapperSendMail = sinon.stub(mockNodeMailerWrapper, 'sendEmail').callsFake((mailOptions) => {
            //     return;
            // })

            // chai.request(server)
            //     .post('/users/register')
            //     .send(registerUserDTO)
            //     .end((err, res) => {
            //         stubNodeMailerWrapperSendMail.calledOnce.should.be.true;
            //         stubNodeMailerWrapperSendMail.calledWith(mailOptions);
            //         stubNodeMailerWrapperSendMail.restore();
            //         stubEmail.restore();
            //         stubUsername.restore();
            //         stubInsertUserId.restore();
            //         res.should.have.status(200);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('success', true);
            //         res.body.should.have.property('msg', "User registered");
            //         res.body.should.have.property('userId', result.insertId);
            //     });
            // });
        });
    });

    describe('/uploadProfileImageUrl route', () => {
        describe('success cases', () => {
            it('should return the response with success property true and and msg "Profile Image Url added successfully", when setting the img url successfuly', async () => {
                const stubHandler = sinon.stub(UserHandlers, "handleUploadProfileImageUrlRequest").callsFake(() => {
                    return Promise.resolve({ success: true, msg: "Profile Image Url added succesfully" });
                })
                const spySend = sinon.spy(response, "send");
                const execute = await userRoute.uploadProfileImageUrl(request as Request, response as Response);

                stubHandler.restore();
                spySend.restore();
                expect(stubHandler.calledOnceWith(request, response, userService)).to.be.true;
                expect(spySend.calledOnceWith({ success: true, msg: "Profile Image Url added succesfully" })).to.be.true;
            });
        });
        describe('error cases', () => {
            it('should return the response with success property false and and msg "profile image url is not set", if the user\'s profile image url is not set', async () => {
                const stubHandler = sinon.stub(UserHandlers, "handleUploadProfileImageUrlRequest").callsFake(() => {
                    return Promise.resolve({ success: false, msg: "profile image url is not set" });
                })
                const spySend = sinon.spy(response, "send");
                const execute = await userRoute.uploadProfileImageUrl(request as Request, response as Response);

                stubHandler.restore();
                spySend.restore();
                expect(stubHandler.calledOnceWith(request, response, userService)).to.be.true;
                expect(spySend.calledOnceWith({ success: false, msg: "profile image url is not set" })).to.be.true;
            });
        });
    });

    describe('/uploadImage route', () => {
        describe('success cases', () => {
            it('should return the response with success property true and and msg "Profile Image added succesfully", if the user\'s profile image and the path to the db are set succesfully', async () => {
                const stubHandler = sinon.stub(UserHandlers, "handleUploadProfileImageRequest").callsFake(() => {
                    return Promise.resolve({ success: true, msg: "Profile Image added succesfully" });
                })
                const spySend = sinon.spy(response, "send");
                const execute = await userRoute.uploadImage(request as Request, response as Response);

                stubHandler.restore();
                spySend.restore();
                expect(stubHandler.calledOnceWithExactly(request, response, userService, {}, {}, {})).to.be.true;
                expect(spySend.calledOnceWith({ success: true, msg: "Profile Image added succesfully" })).to.be.true;
            });
        });
        describe('error cases', () => {
            it('should return the response with the errrorMessage property and the errorStackTace, if the user\'s image url uploads fails', async () => {
                const stubHandler = sinon.stub(UserHandlers, "handleUploadProfileImageRequest").callsFake(() => {
                    return Promise.resolve({ errorMessage: "ErrorMessage", errorStackTrace: "ErrorStackTrace" });
                })
                const spySend = sinon.spy(response, "send");
                const execute = await userRoute.uploadImage(request as Request, response as Response);

                stubHandler.restore();
                spySend.restore();
                expect(stubHandler.calledOnceWithExactly(request, response, userService, {}, {}, {})).to.be.true;
                expect(spySend.calledOnceWith({ errorMessage: "ErrorMessage", errorStackTrace: "ErrorStackTrace" })).to.be.true;
            });
        });
    });

    describe('/authenticate user route', () => {
        describe('error cases', () => {
            it('it should return a response with success property false and msg "User doesn\'t exist" if the username is wrong', async () => {
                const stubHandler = sinon.stub(UserHandlers, "handleAuthenticateRequest").callsFake(() => {
                    return Promise.resolve({ success: false, msg: "User doesn't exist" });
                })
                const spySend = sinon.spy(response, "send");
                const execute = await userRoute.authenticateUser(request as Request, response as Response);

                stubHandler.restore();
                spySend.restore();
                expect(stubHandler.calledOnceWith(request, response, userService)).to.be.true;
                expect(spySend.calledOnceWith({ success: false, msg: "User doesn't exist" })).to.be.true;
            });
            it('it should return a response with success property false and msg Wrong Credentials if the email is confirmed and the password is wrong', async () => {
                const stubHandler = sinon.stub(UserHandlers, "handleAuthenticateRequest").callsFake(() => {
                    return Promise.resolve({ success: false, msg: "Wrong Credentials" });
                })
                const spySend = sinon.spy(response, "send");
                const execute = await userRoute.authenticateUser(request as Request, response as Response);

                stubHandler.restore();
                spySend.restore();
                expect(stubHandler.calledOnceWith(request, response, userService)).to.be.true;
                expect(spySend.calledOnceWith({ success: false, msg: "Wrong Credentials" })).to.be.true;
            });
            it('should return a response with success property false and msg please "confirm your email", if the user hasn\'t confirmed his email', async () => {
                const stubHandler = sinon.stub(UserHandlers, "handleAuthenticateRequest").callsFake(() => {
                    return Promise.resolve({ success: false, msg: "please confirm your email" });
                })
                const spySend = sinon.spy(response, "send");
                const execute = await userRoute.authenticateUser(request as Request, response as Response);

                stubHandler.restore();
                spySend.restore();
                expect(stubHandler.calledOnceWith(request, response, userService)).to.be.true;
                expect(spySend.calledOnceWith({ success: false, msg: "please confirm your email" })).to.be.true;
            });
        });
        describe('success cases', () => {
            it("it should return a response with success property true and a token property with the token, if the user has confirmed his/her email", async () => {
                const stubHandler = sinon.stub(UserHandlers, "handleAuthenticateRequest").callsFake(() => {
                    return Promise.resolve({ success: true, token: "JWT " + "sampleToken" });
                })
                const spySend = sinon.spy(response, "send");
                const execute = await userRoute.authenticateUser(request as Request, response as Response);

                stubHandler.restore();
                spySend.restore();
                expect(stubHandler.calledOnceWith(request, response, userService)).to.be.true;
                expect(spySend.calledOnceWith({ success: true, token: "JWT " + "sampleToken" })).to.be.true;
            });
        });
    });

    describe('/confirmEmail user route', () => {
        it("it should redirect the user if the confirmation is succeeded", async () => {
            const stubHandler = sinon.stub(UserHandlers, "handleConfirmEmailRequest").callsFake(() => {
                return Promise.resolve('http://komic.gr');
            })
            const spyRedirect = sinon.spy(response, "redirect");
            const execute = await userRoute.confirmEmail(request as Request, response as Response);

            stubHandler.restore();
            spyRedirect.restore();
            expect(stubHandler.calledOnceWith(request as Request, response as Response, userService, jwt)).to.be.true;
            expect(spyRedirect.calledOnceWith("http://komic.gr")).to.be.true;
        });
        it("it should send to the user a message 'Confirm update failed' if the confirmation update fails", async () => {
            const stubHandler = sinon.stub(UserHandlers, "handleConfirmEmailRequest").callsFake(() => {
                return Promise.resolve('http://komic.gr');
            })
            const spyRedirect = sinon.spy(response, "redirect");
            const execute = await userRoute.confirmEmail(request as Request, response as Response);

            stubHandler.restore();
            spyRedirect.restore();
            expect(stubHandler.calledOnceWith(request as Request, response as Response, userService, jwt)).to.be.true;
            expect(spyRedirect.calledOnceWith("http://komic.gr")).to.be.true;
        });
        it("it should send to the user a h1 tag with 'Confirmation Failed...' body if the confirmation fails", async () => {
            const stubHandler = sinon.stub(UserHandlers, "handleConfirmEmailRequest").callsFake(() => {
                return Promise.reject();
            })
            const spySend = sinon.spy(response, "send");
            const execute = await userRoute.confirmEmail(request as Request, response as Response);

            stubHandler.restore();
            spySend.restore();
            expect(stubHandler.calledOnceWith(request as Request, response as Response, userService, jwt)).to.be.true;
            expect(spySend.calledOnceWith("<h1>Confirmation failed...</h1>")).to.be.true;
        });
    });

    describe('/profile user route', () => {
        it("it should return a response with a property user and a value the user\'s profile", () => {
            const testUser = createTestProfileUserResponseDTO();
            const stubHandler = sinon.stub(UserHandlers, "handleProfileRequest").callsFake(() => {
                return { user: testUser };
            })
            const spySend = sinon.spy(response, "send");
            userRoute.getUserProfile(request as Request, response as Response);

            stubHandler.restore();
            spySend.restore();
            expect(stubHandler.calledOnceWith(request as Request, response as Response)).to.be.true;
            expect(spySend.calledOnceWith({ user: testUser })).to.be.true;
        });
    });

    describe('/sendEmail user route', () => {
        it('should send the response with a property success set to true if the handler returns true', async () => {
            const stubHandler = sinon.stub(UserHandlers, "handleSendEmailRequest").callsFake(() => {
                return Promise.resolve(true);
            });
            const spySend = sinon.spy(response, "send");
            const execute = await userRoute.sendEmail(request as Request, response as Response);

            stubHandler.restore();
            spySend.restore();
            expect(stubHandler.calledOnce).to.be.true;
            expect(spySend.calledOnceWith({ success: true })).to.be.true;
        });
        it('should send the response with a property success set to false if the handler returns false', async () => {
            const stubHandler = sinon.stub(UserHandlers, "handleSendEmailRequest").callsFake(() => {
                return Promise.resolve(false);
            });
            const spySend = sinon.spy(response, "send");
            const execute = await userRoute.sendEmail(request as Request, response as Response);

            stubHandler.restore();
            spySend.restore();
            expect(stubHandler.calledOnce).to.be.true;
            expect(spySend.calledOnceWith({ success: false })).to.be.true;
        });
        it('should send a response with status 500 if sending the email failed', async () => {
            const stubHandler = sinon.stub(UserHandlers, "handleSendEmailRequest").throws({ message: "ErrorMessage", stack: "ErrorStackTrace" });
            const spySend = sinon.spy(response, "send");
            const stubStatus = sinon.stub(response, "status").returns(response);

            const execute = await userRoute.sendEmail(request as Request, response as Response);

            stubHandler.restore();
            stubStatus.restore();
            spySend.restore();
            expect(stubHandler.calledOnce).to.be.true;
            expect(stubStatus.calledOnceWith(500)).to.be.true;
            expect(spySend.calledOnceWith({ message: "ErrorMessage", stack: "ErrorStackTrace" })).to.be.true;
        });
    });

    describe('/resetPassword user route', () => {
        it('should return a response with a property success set to true if the handler returns true', async () => {
            const stubHandler = sinon.stub(UserHandlers, "handleResetPasswordRequest").callsFake(() => {
                return Promise.resolve({ success: true });
            });
            const spySend = sinon.spy(response, "send");
            const execute = await userRoute.resetPassword(request as Request, response as Response);

            stubHandler.restore();
            spySend.restore();
            expect(stubHandler.calledOnce).to.be.true;
            expect(spySend.calledOnceWith({ success: true })).to.be.true;
        });

        it('should return a response with a property success set to false if the handler returns false', async () => {
            const stubHandler = sinon.stub(UserHandlers, "handleResetPasswordRequest").callsFake(() => {
                return Promise.resolve({ success: false });
            });
            const spySend = sinon.spy(response, "send");
            const execute = await userRoute.resetPassword(request as Request, response as Response);

            stubHandler.restore();
            spySend.restore();
            expect(stubHandler.calledOnce).to.be.true;
            expect(spySend.calledOnceWith({ success: false })).to.be.true;
        });

        it('should send a response with status 500 if resetting the password failed', async () => {
            const stubHandler = sinon.stub(UserHandlers, "handleResetPasswordRequest").throws({ message: "ErrorMessage", stack: "ErrorStackTrace" });
            const spySend = sinon.spy(response, "send");
            const stubStatus = sinon.stub(response, "status").returns(response);
            const execute = await userRoute.resetPassword(request as Request, response as Response);

            stubHandler.restore();
            spySend.restore();
            expect(stubHandler.calledOnce).to.be.true;
            expect(stubStatus.calledOnceWith(500)).to.be.true;
            expect(spySend.calledOnceWith({ message: "ErrorMessage", stack: "ErrorStackTrace" })).to.be.true;
        });
    });
});