import * as express from 'express';
import * as path from 'path';
import * as bodyParser from 'body-parser';
import * as cors from 'cors';
import * as passport from 'passport';
import passportStrategy = require('./config/passport');
import * as config from 'config';
import * as UserRoutes from './src/routes/UserRoutes';
import * as PostRoutes from './src/routes/PostRoutes';
import UnitOfWorkFactory from './config/unitOfWork/UnitOfWorkFactory';
import IUnitOfWork from './config/unitOfWork/IUnitOfWork';

// Creates and configures an ExpressJS web server.
class App {

    // ref to Express instance
    public app: express.Application;
    port = 3000;

    //Run configuration methods on the Express instance.
    constructor() {
        this.app = express();
        this.middleware();
        this.routes();
    }

    // Configure Express middleware.
    private middleware(): void {
        this.app.use(bodyParser.urlencoded({ extended: true }));
        this.app.use(bodyParser.json());
        this.app.use(cors());
        this.app.use(express.static(path.join(__dirname, 'public')));

        

        this.app.use(passport.initialize());
        this.app.use(passport.session());
        passportStrategy(passport);
    }

    // Configure API endpoints.
    private routes(): void {

        // release connection on finish
        this.app.use((req, res, next) => {
            function release() {
                if(req.uow) {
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

        this.app.use('/users', UserRoutes);
        this.app.use('/posts', PostRoutes);

        this.app.get('/', (req, res) => {
            res.send('Invalid Endpoint');
        });

        this.app.listen(this.port, () => {
            console.log('Server started on port: ' + this.port);
        })
    }
}

export default new App();