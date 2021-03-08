import "reflect-metadata";
import { InversifyExpressServer } from "inversify-express-utils";
import { Container } from "inversify";
import { CreateContainer } from './Helpers/DI/DI';
import TYPES from "./Helpers/DI/Types";
import express, { Application } from 'express';
import { urlencoded, json } from 'body-parser';
import cors from 'cors';
import passport from 'passport';
import { passportFactory } from './Helpers/Passport/passport';
import swaggerUI from 'swagger-ui-express';
import { swaggerDocument } from './swagger';

import "./WebApi/Routes/User/UserRoutes";
import "./WebApi/Routes/PostRoutes";
import "./WebApi/Routes/CategoryRoutes";

const port = process.env.PORT || 3000;
const currentApiVersion = 'v1';
const rootPath = `/api/${currentApiVersion}`;

class App {
    public server: InversifyExpressServer;

    constructor() {
        const container = CreateContainer()
        this.server = new InversifyExpressServer(container, null, { rootPath: rootPath });
        this.server.setConfig((app: Application) => {
            this.coreMiddleware(app);
            this.passportMiddleware(app, container);
            app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerDocument));
            this.setRoutes(app);
        });

        const serverInstance = this.server.build();

        serverInstance.listen(port, () => {
            console.log(`Komic.gr api v1.0.0 running on port: ${port}`);
        });
    }

    private coreMiddleware(app: Application): void {
        const options: cors.CorsOptions = {
            allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Accept", "X-Access-Token", "Authorization"],
            credentials: true,
            methods: "GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE",
            origin: process.env.APPLICATION_URL,
            preflightContinue: false
        };

        app.use(cors(options));
        app.use(urlencoded({ extended: true }));
        app.use(json({ limit: '1.5mb' }), (err, req, res, next) => {
            if (err)
                return res.status(err.status).json({ errorMessage: err.message, errorStackTrace: err.code });
            next(); // if it's not a 413, let the default error handling do it. 
        });
        app.use(rootPath, express.static('uploads'));
        app.use('/images', express.static(__dirname + '/src/Assets/Images'));
    }

    private passportMiddleware(app: Application, container: Container) {
        app.use(passport.initialize());
        app.use(passport.session());
        const passportStrategy = passportFactory(container.get(TYPES.IUserRepository));
        passportStrategy(passport);
    }

    private setRoutes(app: Application): void {
        app.get('/', (req, res) => {
            res.redirect('/api-docs');
        });
    }
}

export default new App();