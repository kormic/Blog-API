// import { Request, Response } from 'express';
// // import multer from 'multer';

// import { handleUploadProfileImageRequest } from '../../../WebApi/Controllers/UserController/index';

// import IUserService from '../../../Application.Services/User/IUserService';
// import { UserServiceMOCK } from '../../Mocks/UserServiceMock';
// import User from '../../../Domain/Models/User/User';

// describe('UploadProfileImageRouteHandler', () => {
//     let request: Partial<Request>;
//     let response: Partial<Response>;
//     let userService: IUserService;

//     const storageOptions: multer.DiskStorageOptions = {
//         destination: 'uploads/',
//         filename: function (req: Request, file: { originalname: string }, callback: Function) {
//             callback(null, 'profile.' + file.originalname.split('.')[1]);
//         }
//     };
//     const singleFunction = (userFile: string) => 'SingleFunctionMock';
//     const multerStub = vitest.spyOn(multer, "diskStorage").mockImplementation(() => { return { single: singleFunction } });
//     const multerFactory = (options: multer.DiskStorageOptions) => (() => multerStub({ storage: options }));

//     beforeEach(() => {
//         request = {
//             user: {
//                 id: 1
//             } as User,
//             file: {
//                 originalname: 'test.png'
//             } as Express.Multer.File
//         };
//         userService = new UserServiceMOCK();
//         multerStub.callCount = 0;
//     });

//     afterEach(() => {
//         multerStub.mockRestore();
//     });

//     describe('success cases', () => {
//         it('should return an object with success property true and msg "Profile Image added succesfully"', async () => {
//             const storageOptionsClone = Object.assign({}, storageOptions);
//             storageOptionsClone.destination = (storageOptions.destination! as String).concat(String(request.user!.id)).concat('/');
//             const profileImageUrl = '/profile-images/' + request.user!.id + '/profile.' + request.file!.originalname.split('.')[1];
//             const stubSetProfileImageUrl = vitest.spyOn(userService, "setProfileImageUrl").mockImplementation(() => Promise.resolve(true));
//             const spyMulterFactory = vitest.spyOn(multerFactory);
//             const promisifyMulterMock: Function = () => Promise.resolve();
//             // const spyPromisifyMulterMock = vitest.spyOn(promisifyMulterMock).withArgs(singleFunction, request, response);
//             const handler = handleUploadProfileImageRequest(request as AuthenticatedRequest, response as Response, userService, spyMulterFactory, storageOptions, promisifyMulterMock);
//             const updated = await handler;

//             stubSetProfileImageUrl.mockRestore();
//             expect(handler).to.be.instanceOf(Promise);
//             expect(spyMulterFactory).toHaveBeenCalledOnce();
//             expect(spyMulterFactory.getCall(0).args[0]).to.deep.equal(storageOptionsClone);
//             // expect(spyPromisifyMulterMock).toHaveBeenCalledExactlyOnceWith(singleFunction('userFile'), request, response);
//             expect(multerStub).toHaveBeenCalledOnce();
//             expect(multerStub.getCall(0).args[0]).to.deep.equal({ storage: storageOptionsClone });
//             expect(stubSetProfileImageUrl).toHaveBeenCalledExactlyOnceWith(request.user!.id, profileImageUrl);
//             expect(updated).to.deep.equal({ success: true, msg: "Profile Image added succesfully" });
//         });
//         it('should return an object with success property false and msg "Profile Image added succesfully"', async () => {
//             const storageOptionsClone = Object.assign({}, storageOptions);
//             storageOptionsClone.destination = (storageOptions.destination! as String).concat(String(request.user!.id)).concat('/');
//             const profileImageUrl = '/profile-images/' + request.user!.id + '/profile.' + request.file!.originalname.split('.')[1];
//             const stubSetProfileImageUrl = vitest.spyOn(userService, "setProfileImageUrl").mockImplementation(() => Promise.resolve(false));
//             const spyMulterFactory = vitest.spyOn(multerFactory);
//             const promisifyMulterMock: Function = () => Promise.resolve();
//             const handler = handleUploadProfileImageRequest(request as AuthenticatedRequest, response as Response, userService, spyMulterFactory, storageOptions, promisifyMulterMock);
//             const updated = await handler;

//             stubSetProfileImageUrl.mockRestore();
//             expect(handler).to.be.instanceOf(Promise);
//             expect(spyMulterFactory).toHaveBeenCalledOnce();
//             expect(spyMulterFactory.getCall(0).args[0]).to.deep.equal(storageOptionsClone);
//             expect(multerStub).toHaveBeenCalledOnce();
//             expect(multerStub.getCall(0).args[0]).to.deep.equal({ storage: storageOptionsClone });
//             expect(stubSetProfileImageUrl).toHaveBeenCalledExactlyOnceWith(request.user!.id, profileImageUrl);
//             expect(updated).to.deep.equal({ success: false, msg: "Profile Image added succesfully" });
//         });
//     });
//     describe('error cases', () => {
//         it('should return an error with the errorMessage and the errorStackTrace properties, if the promisifyMulter throws an error', async () => {
//             const storageOptionsClone = Object.assign({}, storageOptions);
//             storageOptionsClone.destination = (storageOptions.destination! as String).concat(String(request.user!.id)).concat('/');
//             const profileImageUrl = '/profile-images/' + request.user!.id + '/profile.' + request.file!.originalname.split('.')[1];
//             const stubSetProfileImageUrl = vitest.spyOn(userService, "setProfileImageUrl").mockImplementation(() => Promise.resolve(true));
//             const spyMulterFactory = vitest.spyOn(multerFactory);
//             const error = { message: 'ErrorMessage', stack: "ErrorStackTrace" };
//             const promisifyMulterMock: Function = () => Promise.reject(error);
//             const handler = handleUploadProfileImageRequest(request as AuthenticatedRequest, response as Response, userService, spyMulterFactory, storageOptions, promisifyMulterMock);
//             const updated = await handler;

//             stubSetProfileImageUrl.mockRestore();

//             expect(handler).to.be.instanceOf(Promise);
//             expect(spyMulterFactory).toHaveBeenCalledOnce();
//             expect(spyMulterFactory.getCall(0).args[0]).to.deep.equal(storageOptionsClone);
//             expect(multerStub).toHaveBeenCalledOnce();
//             expect(multerStub.getCall(0).args[0]).to.deep.equal({ storage: storageOptionsClone });
//             expect(stubSetProfileImageUrl).not.toHaveBeenCalled();
//             expect(updated).to.deep.equal({ errorMessage: error.message, errorStackTrace: error.stack });
//         });
//         it('should return an error with the errorMessage and the errorStackTrace properties, if the setProfileImageUrl throws an error', async () => {
//             const storageOptionsClone = Object.assign({}, storageOptions);
//             storageOptionsClone.destination = (storageOptions.destination! as String).concat(String(request.user!.id)).concat('/');
//             const profileImageUrl = '/profile-images/' + request.user!.id + '/profile.' + request.file!.originalname.split('.')[1];
//             const error = { message: 'ErrorMessage', stack: "ErrorStackTrace" };
//             const stubSetProfileImageUrl = vitest.spyOn(userService, "setProfileImageUrl").mockImplementation(() => Promise.reject(error));
//             const spyMulterFactory = vitest.spyOn(multerFactory);
//             const promisifyMulterMock: Function = () => Promise.resolve();
//             const handler = handleUploadProfileImageRequest(request as AuthenticatedRequest, response as Response, userService, spyMulterFactory, storageOptions, promisifyMulterMock);
//             const updated = await handler;

//             stubSetProfileImageUrl.mockRestore();

//             expect(handler).to.be.instanceOf(Promise);
//             expect(spyMulterFactory).toHaveBeenCalledOnce();
//             expect(spyMulterFactory.getCall(0).args[0]).to.deep.equal(storageOptionsClone);
//             expect(multerStub).toHaveBeenCalledOnce();
//             expect(multerStub.getCall(0).args[0]).to.deep.equal({ storage: storageOptionsClone });
//             expect(stubSetProfileImageUrl).toHaveBeenCalledOnce();
//             expect(updated).to.deep.equal({ errorMessage: error.message, errorStackTrace: error.stack });
//         });

//     });
// });
