import ServerCore from '../../server-core';
import * as express from 'express';
import * as path from 'path';
import * as bodyParser from 'body-parser';
import * as cors from 'cors';
import * as passport from 'passport';
import passportStrategyDouble from '../test/passportDouble';
import * as config from 'config';
import * as UserRoutes from '../../src/routes/UserRoutes';
import * as PostRoutes from '../../src/routes/PostRoutes';
import * as CategoryRoutes from '../../src/routes/CategoryRoutes';
import UnitOfWorkFactory from '../../config/unitOfWork/UnitOfWorkFactory';
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';
import IUserService from '../../src/interfaces/IUserService';
import IPostService from '../../src/interfaces/IPostService';
import ICategoryService from '../../src/interfaces/ICategoryService';
import INodeMailerWrapper from '../interfaces/INodeMailerWrapper';

// Creates and configures an ExpressJS web server.
class ServerTest extends ServerCore {

    // ref to Express instance
    private server: any;
    public nodeMailerWrapperMock: INodeMailerWrapper;
    public userServiceMock: IUserService;
    public postServiceMock: IPostService;
    public categoryServiceMock: ICategoryService;

    //Run configuration methods on the Express instance.
    constructor(mockUserService: IUserService, mockPostService?: IPostService, mockCategoryService?: ICategoryService, mockNodeMailer?: INodeMailerWrapper) {
        super()
        this.userServiceMock = mockUserService;
        if(mockNodeMailer)
            this.nodeMailerWrapperMock = mockNodeMailer;
        if(mockPostService)
            this.postServiceMock = mockPostService;
        if(mockCategoryService)
            this.categoryServiceMock = mockCategoryService;
        this.passportMiddlewareDouble();
        this.routes();
    }

    private passportMiddlewareDouble() {
        this.app.use(passport.initialize());
        this.app.use(passport.session());
        passportStrategyDouble(passport);
    }

    // Configure API endpoints.
    private routes(): void {

        // service
        this.app.use((req, res, next) => {
            req['nodeMailerWrapper'] = <INodeMailerWrapper>this.nodeMailerWrapperMock;
            req['userService'] = <IUserService>this.userServiceMock;
            req['postService'] = <IPostService>this.postServiceMock;
            req['categoryService'] = <ICategoryService>this.categoryServiceMock;
            next();
        });

        this.app.use('/users', UserRoutes);
        this.app.use('/posts', PostRoutes);
        this.app.use('/categories', CategoryRoutes);

        this.app.get('/', (req, res) => {
            res.send('Invalid Endpoint');
        });

        this.server = this.app.listen(this.port, () => {})
    }

    public closeServer() {
        this.server.close();
    }
}

export default ServerTest;