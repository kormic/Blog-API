declare namespace Express {
    export interface Request {
        userFromPassport: import('../../../src/Domain/Models/User/User').default;
    }
}