import ServerCore from '../../server-core';
import * as passport from 'passport';
import passportStrategyDouble from '../Test/passportDouble';
import * as UserRoutes from '../../src/WebApi/Routes/UserRoutes';
import * as PostRoutes from '../../src/WebApi/Routes/PostRoutes';
import * as CategoryRoutes from '../../src/WebApi/Routes/CategoryRoutes';
import IUserService from '../../src/Application.Services/User/IUserService';
import IPostService from '../../src/Application.Services/Post/IPostService';
import ICategoryService from '../../src/Application.Services/Category/ICategoryService';
import INodeMailerWrapper from '../../src/Helpers/NodeMailer/INodeMailerWrapper';

// Creates and configures an ExpressJS web server.
class ServerTest extends ServerCore {

    // ref to Express instance
    private server: any;
    public nodeMailerWrapperMock?: INodeMailerWrapper;
    public userServiceMock: IUserService;
    public postServiceMock?: IPostService;
    public categoryServiceMock?: ICategoryService;

    //Run configuration methods on the Express instance.
    constructor(mockUserService: IUserService, mockPostService?: IPostService, mockCategoryService?: ICategoryService, mockNodeMailer?: INodeMailerWrapper) {
        super()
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