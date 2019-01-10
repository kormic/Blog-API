import "reflect-metadata";
import { InversifyExpressServer } from "inversify-express-utils";
import { CreateContainer } from './src/Helpers/DI/DI';
import * as express from "express"
import * as bodyParser from 'body-parser';
import * as cors from 'cors';
import * as passport from 'passport';
import passportStrategy = require('./config/passport');

import { getRoute, isRegisterRoute } from './src/Helpers/Routes';

import * as multer from 'multer';

import { UserController } from './src/WebApi/Controllers/UserController/UserController';
import { PostsController } from './src/WebApi/Controllers/PostsController/PostsController'
import { CategoryController } from './src/WebApi/Controllers/CategoryController/CategoryController';
import RouteUrl from './src/Domain/Models/RouteUrl';
import NodeMailerWrapper from './src/Helpers/NodeMailer/NodeMailerWrapper';
import UnitOfWorkFactory from './src/UnitOfWork/UnitOfWorkFactory';
import IUnitOfWork from './src/UnitOfWork/IUnitOfWork';

import "./src/WebApi/Routes/UserRoutes";
import "./src/WebApi/Routes/PostRoutes";
import "./src/WebApi/Routes/CategoryRoutes";

const port = process.env.PORT || 3000;

class App {

    private multerOptions: multer.Options = {};
    private storageOptions: multer.DiskStorageOptions = {};

    // ref to Express instance
    public server: InversifyExpressServer;

    //Run configuration methods on the Express instance.
    constructor() {
        this.server = new InversifyExpressServer(CreateContainer());
        this.server.setConfig((app: express.Application) => {
            this.coreMiddleware(app);
            this.passportMiddleware(app);
            this.repositoryPatternMiddleware(app);
            this.setRoutes(app);
          });

          const serverInstance = this.server.build();

        serverInstance.listen(port, () => {
            console.log(`Komic.gr api v0.2.0 running on port: ${port}`);
        });
    }

    // Configure Express middleware.
    private coreMiddleware(app: express.Application): void {
        const options:cors.CorsOptions = {
            allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Accept", "X-Access-Token", "Authorization"],
            credentials: true,
            methods: "GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE",
            origin: process.env.APPLICATION_URL || "https://www.komic.gr",
            preflightContinue: false
            };
        app.use(cors(options));
        app.use(bodyParser.urlencoded({ extended: true }));
        app.use(bodyParser.json({limit: '1.5mb'}),(err, req, res, next) => {
            if(err)
                return res.status(err.status).json({errorMessage: err.message, errorStackTrace: err.code});
            next(); // if it's not a 413, let the default error handling do it. 
            });
        app.use(express.static('uploads'));
        app.use('/images', express.static(__dirname +'/src/Assets/Images'));
    }

    private passportMiddleware(app: express.Application) {
        app.use(passport.initialize());
        app.use(passport.session());
        passportStrategy(passport)
    }

    private repositoryPatternMiddleware(app: express.Application) {
        // release connection on finish
        app.use((req, res, next) => {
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
        app.use((req, res, next) => {
            UnitOfWorkFactory.create()
                .then((uow: IUnitOfWork) => {
                    req['uow'] = uow;
                    next();
                });
        });

        // repo
        app.use((req, res, next) => {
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
        app.use((req, res, next) => {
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
    private setRoutes(app: express.Application): void {
        app.get('/', (req, res) => {
            res.send('Komic gr api v0.2.0');
        });
    }
}

export default new App();