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
import UserService from '../../src/services/UserService';
import IPostService from '../../src/services/PostService';
import PostService from '../../src/services/PostService';

// Creates and configures an ExpressJS web server.
class ServerTest extends ServerCore {

    // ref to Express instance
    private server: express.Application;
    public serviceMock: any;
    private serviceType: string;
    //Run configuration methods on the Express instance.
    constructor(mockService: any, serviceType: string) {
        super()
        this.serviceType = serviceType;
        this.serviceMock = mockService;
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
            switch (this.serviceType) {
                case 'UserService': 
                    req.service = <IUserService>this.serviceMock
                    break;
                case 'PostService':
                    req.service = <IPostService>this.serviceMock
                    break;
                default:
                    console.log("Uknown service type");
    
            }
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