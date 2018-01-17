import * as express from 'express';
import * as passport from 'passport';
import passportStrategy = require('./config/passport');
import * as config from 'config';
import * as UserRoutes from './src/routes/UserRoutes';
import * as PostRoutes from './src/routes/PostRoutes';
import UnitOfWorkFactory from './config/unitOfWork/UnitOfWorkFactory';
import IUnitOfWork from './config/unitOfWork/IUnitOfWork';
import { UserController } from './src/Controllers/UserController/UserController'
import IUserService from './src/interfaces/IUserService';
import UserService from './src/services/UserService';
import ServerCore from './server-core';
import { getRoute } from './src/infrastructure/index';
import RouteUrl from './src/models/domain/RouteUrl';

// Creates and configures an ExpressJS web server.
class AppServer extends ServerCore {

    //Run configuration methods on the Express instance.
    constructor() {
        super();
        this.passportMiddleware();
        this.repositoryPatternMiddleware();
        this.setRoutes();
    }

    private passportMiddleware() {
        this.app.use(passport.initialize());
        this.app.use(passport.session());
        passportStrategy(passport)
    }

    private repositoryPatternMiddleware() {
        // release connection on finish
        this.app.use((req, res, next) => {
            function release() {
                if (req.uow) {
                    req.uow.connection.release();
                }
            }
            res.on("finish", release);
            res.on("close", release);
            next();
        });

        // uow per-request
        this.app.use((req, res, next) => {
            UnitOfWorkFactory.create()
                .then((uow: IUnitOfWork) => {
                    req.uow = uow;
                    next();
                });
        });

        // repo
        this.app.use((req, res, next) => {
            switch (getRoute(<string>req.url)) {
                case RouteUrl.Users:
                    UserController.attachUserRepository(req, res, next);
                    break;
                case RouteUrl.Posts:
                    console.log("PostService");
                default:
                    break;
            }            
            next();
        });

        // service
        this.app.use((req, res, next) => {
            UserController.attachUserService(req, res);
            next();
        });
    }

    // Configure Web API endpoints.
    private setRoutes(): void {
        this.app.use('/users', UserRoutes);
        this.app.use('/posts', PostRoutes);

        this.app.get('/', (req, res) => {
            res.send('Invalid Endpoint');
        });

        this.app.listen(this.port, () => {
            console.log('App Server started on port: ' + this.port);
        })
    }
}

export default new AppServer();