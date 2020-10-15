import { UsersDefinitions, UsersPaths } from './WebApi/Routes/User/UserRoutes.docs';

export const swaggerDocument = {
    openapi: '3.0.1',
    info: {
        version: '1.0.0',
        title: 'KomicGR API Documentation',
        description: 'This is the documentation for the komicGR API',
        termsOfService: '',
        contact: {
            name: 'Michael Kornelakis',
            email: 'kornelakism@gmail.com',
            url: 'https://komic.gr'
        },
        license: {
            name: 'MIT'
        }
    },
    servers: [{
        url: "{protocol}://{host}:{port}",
        variables: {
            host: {
                default: "localhost"
            },
            protocol: {
                enum: ["http", "https"],
                default: "http"
            },
            port: {
                default: 3000
            }
        }
    }],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'apiKey',
                in: 'header',
                name: 'Authorization',
                description: 'Auth token prefixed with JWT'
            }
        },
    },
    paths: {
        ...UsersPaths
    },
    definitions: {
        ...UsersDefinitions
    },
}