import * as express from 'express';
import * as path from 'path';
import * as bodyParser from 'body-parser';
import * as cors from 'cors';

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
        this.app.use(bodyParser.urlencoded({ extended: true }));
        this.app.use(bodyParser.json());
        this.app.use(cors());
        this.app.use(express.static('uploads'));
        this.app.use('/images', express.static(__dirname +'/src/assets/images'));
    }
}

export default ServerCore;