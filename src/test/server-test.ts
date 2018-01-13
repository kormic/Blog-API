import ServerCore from '../../server-core';
import * as express from 'express';
import * as path from 'path';
import * as bodyParser from 'body-parser';
import * as cors from 'cors';
import * as passport from 'passport';
import passportStrategy = require('../../config/passport');
import * as config from 'config';
import * as UserRoutes from '../../src/routes/UserRoutes';
import * as PostRoutes from '../../src/routes/PostRoutes';
import UnitOfWorkFactory from '../../config/unitOfWork/UnitOfWorkFactory';
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';
import { createRepository, createService, handleRegister } from '../../src/Controllers/UserController'
import IUserService from '../../src/interfaces/IUserService';
import UserService from '../../src/services/UserService';

// Creates and configures an ExpressJS web server.
class ServerTest extends ServerCore {

    // ref to Express instance
    private server: express.Application;
    public userServiceMock: IUserService;

    //Run configuration methods on the Express instance.
    constructor(mock: IUserService) {
        super()
        this.userServiceMock = mock;
        this.routes();
    }

    // Configure API endpoints.
    private routes(): void {

        // service
        this.app.use((req, res, next) => {
            req.service = <IUserService>this.userServiceMock
            next();
        });

        this.app.use('/users', UserRoutes);
        // this.app.use('/posts', PostRoutes);

        this.app.get('/', (req, res) => {
            res.send('Invalid Endpoint');
        });
        console.log(this.port);
        this.server = this.app.listen(this.port, () => {
            console.log('Server started on port: ' + this.port);
        })
    }

    public closeServer() {
        this.server.close();
    }
}

export default ServerTest;