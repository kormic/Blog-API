import "reflect-metadata";
import { InversifyExpressServer } from "inversify-express-utils";
import { Container } from "inversify";
import { CreateContainer } from './src/Helpers/DI/DI';
import TYPES from "./src/Helpers/DI/Types";
import * as express from "express"
import * as bodyParser from 'body-parser';
import * as cors from 'cors';
import * as passport from 'passport';
import { passportFactory } from './src/Helpers/Passport/passport';

import "./src/WebApi/Routes/UserRoutes";
import "./src/WebApi/Routes/PostRoutes";
import "./src/WebApi/Routes/CategoryRoutes";

const port = process.env.PORT || 3000;

class App {
    public server: InversifyExpressServer;

    constructor() {
        const container = CreateContainer()
        this.server = new InversifyExpressServer(container);
        this.server.setConfig((app: express.Application) => {
            this.coreMiddleware(app);
            this.passportMiddleware(app, container);
            this.setRoutes(app);
          });

        const serverInstance = this.server.build();

        serverInstance.listen(port, () => {
            console.log(`Komic.gr api v0.2.0 running on port: ${port}`);
        });
    }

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

    private passportMiddleware(app: express.Application, container: Container) {
        app.use(passport.initialize());
        app.use(passport.session());
        const passportStrategy = passportFactory(container.get(TYPES.IUserRepository));
        passportStrategy(passport);
    }

    private setRoutes(app: express.Application): void {
        app.get('/', (req, res) => {
            res.send('Komic gr api v0.2.0');
        });
    }
}

export default new App();