import * as express from 'express';
import * as bodyParser from 'body-parser';
import * as cors from 'cors';
import * as passport from 'passport';
import passportStrategyDouble from '../Test/passportDouble';
import * as UserRoutes from '../../src/WebApi/Routes/UserRoutes';
import * as PostRoutes from '../../src/WebApi/Routes/PostRoutes';
import * as CategoryRoutes from '../../src/WebApi/Routes/CategoryRoutes';
import IUserService from '../../src/Application.Services/User/IUserService';
import IPostService from '../../src/Application.Services/Post/IPostService';
import ICategoryService from '../../src/Application.Services/Category/ICategoryService';
import INodeMailerWrapper from '../../src/Helpers/NodeMailer/INodeMailerWrapper';

class ServerTest {

    public app: express.Application;
    port = 3000;
    private server: any;
    public nodeMailerWrapperMock?: INodeMailerWrapper;
    public userServiceMock: IUserService;
    public postServiceMock?: IPostService;
    public categoryServiceMock?: ICategoryService;

    //Run configuration methods on the Express instance.
    constructor(mockUserService: IUserService, mockPostService?: IPostService, mockCategoryService?: ICategoryService, mockNodeMailer?: INodeMailerWrapper) {
        this.app = express();
        this.coreMiddleware();
        this.userServiceMock = mockUserService;
        if(mockNodeMailer)
            this.nodeMailerWrapperMock = mockNodeMailer;
        if(mockPostService)
            this.postServiceMock = mockPostService;
        if(mockCategoryService)
            this.categoryServiceMock = mockCategoryService;
        this.passportMiddlewareDouble();
        this.routes();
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

    private passportMiddlewareDouble() {
        this.app.use(passport.initialize());
        this.app.use(passport.session());
        passportStrategyDouble(passport);
    }

    // Configure API endpoints.
    private routes(): void {

        // service
        this.app.use((req, res, next) => {
            req['nodeMailerWrapper'] = <INodeMailerWrapper>this.nodeMailerWrapperMock;
            req['userService'] = <IUserService>this.userServiceMock;
            req['postService'] = <IPostService>this.postServiceMock;
            req['categoryService'] = <ICategoryService>this.categoryServiceMock;
            next();
        });

        this.app.use('/users', UserRoutes);
        this.app.use('/posts', PostRoutes);
        this.app.use('/categories', CategoryRoutes);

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