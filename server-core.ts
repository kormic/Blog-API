import * as express from 'express';
import * as path from 'path';
import * as bodyParser from 'body-parser';
import * as cors from 'cors';
import { config } from './src/shared/config';

class ServerCore {
    // ref to Express instance
    public app: express.Application;
    port = 3000;

    constructor() {
        this.app = express();
        this.coreMiddleware();

    }

    // Configure Express middleware.
    private coreMiddleware(): void {
        const options:cors.CorsOptions = {
            allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Accept", "X-Access-Token", "Authorization"],
            credentials: true,
            methods: "GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE",
            origin: process.env.APPLICATION_URL || "http://komic.gr",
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
        this.app.use('/images', express.static(__dirname +'/src/assets/images'));
    }
}

export default ServerCore;