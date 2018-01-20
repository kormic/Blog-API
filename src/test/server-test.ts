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
import UnitOfWorkFactory from '../../config/unitOfWork/UnitOfWorkFactory';
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';
import IUserService from '../../src/interfaces/IUserService';
import IPostService from '../../src/interfaces/IPostService';

// Creates and configures an ExpressJS web server.
class ServerTest extends ServerCore {

    // ref to Express instance
    private server: express.Application;
    public userServiceMock: IUserService;
    public postServiceMock: IPostService;

    //Run configuration methods on the Express instance.
    constructor(mockUserService: IUserService, mockPostService?: IPostService) {
        super()
        this.userServiceMock = mockUserService;
        if(mockPostService)
            this.postServiceMock = mockPostService;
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
            req.userService = <IUserService>this.userServiceMock;
            req.postService = <IPostService>this.postServiceMock;
            next();
        });

        this.app.use('/users', UserRoutes);
        this.app.use('/posts', PostRoutes);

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