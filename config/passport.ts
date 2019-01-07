import { ExtractJwt, Strategy as JwtStrategy, StrategyOptions } from 'passport-jwt';
import config = require('config');
import User from '../src/Domain/Models/User/User';
import IUserRepository from '../src/DataAccess/Sql/Repositories/User/IUserRepository';
import UserRepository from '../src/DataAccess/Sql/Repositories/User/UserRepository';

function passportStrategy(passport){
    let extractJwt = ExtractJwt;
    let options: StrategyOptions = {
        jwtFromRequest: extractJwt.fromAuthHeaderWithScheme('jwt'),
        secretOrKey: config['secret'],
        passReqToCallback: true
    };
    
    passport.use(new JwtStrategy(options, (req, jwt_payload, done) => {
            let userRepository: IUserRepository = <UserRepository>req.userRepo;
            userRepository.getById(jwt_payload.Id).then((user: User) => {
                if(user){
                    return done(null, User.toProfileResponse(user));
                }else {
                    return done(new Error("User not found"), null);
                }
            }).catch(err => {
                return done(err, null);
            });
    }));
}

export = passportStrategy;