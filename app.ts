import * as express from 'express';
import * as bodyParser from 'body-parser';
import * as cors from 'cors';
import * as passport from 'passport';
import passportStrategy = require('./config/passport');
import * as UserRoutes from './src/WebApi/Routes/UserRoutes';
import * as PostRoutes from './src/WebApi/Routes/PostRoutes';
import * as CategoryRoutes from './src/WebApi/Routes/CategoryRoutes';

import { getRoute, isRegisterRoute } from './src/Helpers/Routes';

import * as multer from 'multer';

import { UserController } from './src/WebApi/Controllers/UserController/UserController';
import { PostsController } from './src/WebApi/Controllers/PostsController/PostsController'
import { CategoryController } from './src/WebApi/Controllers/CategoryController/CategoryController';
import RouteUrl from './src/Domain/Models/RouteUrl';
import NodeMailerWrapper from './src/Helpers/NodeMailer/NodeMailerWrapper';
import UnitOfWorkFactory from './src/UnitOfWork/UnitOfWorkFactory';
import IUnitOfWork from './src/UnitOfWork/IUnitOfWork';

class App {

    private multerOptions: multer.Options = {};
    private storageOptions: multer.DiskStorageOptions = {};

    // ref to Express instance
    public app: express.Application;
    port = 3000;

    //Run configuration methods on the Express instance.
    constructor() {
        this.app = express();
        this.coreMiddleware();
        this.passportMiddleware();
        this.repositoryPatternMiddleware();
        this.setRoutes();
    }

    // Configure Express middleware.
    private coreMiddleware(): void {
        const options:cors.CorsOptions = {
            allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Accept", "X-Access-Token", "Authorization"],
            credentials: true,
            methods: "GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE",
            origin: process.env.APPLICATION_URL || "https://www.komic.gr",
            preflightContinue: false
            };
        this.app.use(cors(options));
        this.app.use(bodyParser.urlencoded({ extended: true }));
        this.app.use(bodyParser.json({limit: '1.5mb'}),(err, req, res, next) => {
            if(err)
                return res.status(err.status).json({errorMessage: err.message, errorStackTrace: err.code});
            next(); // if it's not a 413, let the default error handling do it. 
            });
        this.app.use(express.static('uploads'));
        this.app.use('/images', express.static(__dirname +'/src/Assets/Images'));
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
                if (req['uow']) {
                    req['uow'].connection.release();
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
                    req['uow'] = uow;
                    next();
                });
        });

        // repo
        this.app.use((req, res, next) => {
            UserController.attachUserRepository(req, res, next);
            switch (getRoute(<string>req.url)) {
                // case RouteUrl.Users:
                //     UserController.attachUserRepository(req, res, next);
                //     console.log("User Repo");
                //     break;
                case RouteUrl.Posts:
                    PostsController.attachPostRepository(req, res, next);
                    break;
                case RouteUrl.Categories:
                    PostsController.attachPostRepository(req, res, next);
                    CategoryController.attachCategoryRepository(req, res, next);
                default:
                    break;
            }
            next();
        });

        // service
        this.app.use((req, res, next) => {
            UserController.attachUserService(req, res);
            switch (getRoute(<string>req.url)) {
                case RouteUrl.Users:
                    if(isRegisterRoute(<string>req.url)) {
                        NodeMailerWrapper.attachNodeMailerWrapper(req, res);
                        break;
                    }
                //     UserController.attachUserService(req, res);
                //     console.log("User Service");
                //     break;
                case RouteUrl.Posts:
                    PostsController.attachPostService(req, res);
                    break;
                case RouteUrl.Categories:
                    PostsController.attachPostService(req, res);
                    CategoryController.attachCategoryService(req, res);
                default:
                    break;
            }
            next();
        });
    }

    // Configure Web API endpoints.
    private setRoutes(): void {
        this.app.use('/users', UserRoutes);
        this.app.use('/posts', PostRoutes);
        this.app.use('/categories', CategoryRoutes);

        this.app.get('/', (req, res) => {
            res.send('Komic gr api v0.2.0');
        });

        this.app.listen(this.port, () => {
            console.log('App Server started on port: ' + this.port);
        })
    }
}

export default new App();