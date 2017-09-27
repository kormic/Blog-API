import passportStrategy = require('./config/passport');
import * as express from 'express';
import * as path from 'path';
import * as bodyParser from 'body-parser';
import * as cors from 'cors';
import * as passport from 'passport';
import * as mongoose from 'mongoose';
import * as config from 'config';
import * as Users from './src/routes/users';
import * as Posts from './src/routes/posts';

// Creates and configures an ExpressJS web server.
class App {

    // ref to Express instance
    public app: express.Application;
    port = 3000;

    //Run configuration methods on the Express instance.
    constructor() {
        this.connect();
        this.app = express();
        this.middleware();
        this.routes();
    }

    //Connect to DB
    connect() {

        mongoose.connect(config.dbHost, {
            useMongoClient: true,
            promiseLibrary: global.Promise
        });

        mongoose.connection.on('connected', () => {
            console.log("Connected to Database " + config.dbHost);
        });

        mongoose.connection.on('error', () => {
            console.log("Database error " + config.dbHost);
        })
    }

    // Configure Express middleware.
    private middleware(): void {
        this.app.use(cors());
        this.app.use(express.static(path.join(__dirname, 'public')));
        this.app.use(bodyParser.json());
        this.app.use(passport.initialize());
        this.app.use(passport.session());
        passportStrategy(passport);
        this.app.use('/users', Users);
        this.app.use('/posts', Posts);
    }

    // Configure API endpoints.
    private routes(): void {

        this.app.get('/', (req, res) => {
            res.send('Invalid Endpoint');
        });

        this.app.listen(this.port, () => {
            console.log('Server started on port: ' + this.port);
        })
    }
}

export default new App();