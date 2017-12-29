import { ExtractJwt, Strategy as JwtStrategy, StrategyOptions } from 'passport-jwt';
import User from '../src/models/domain/user';
import config = require('config');
import IUserRepository from '../src/interfaces/IUserRepository';
import UserRepository from '../src/repositories/UserRepository';

function passportStrategy(passport){
    let extractJwt = ExtractJwt;
    let options: StrategyOptions = {
        jwtFromRequest: extractJwt.fromAuthHeaderWithScheme('jwt'),
        secretOrKey: config.secret,
        passReqToCallback: true
    };
    
    passport.use(new JwtStrategy(options, (req, jwt_payload, done) => {
            let userRepository: IUserRepository = new UserRepository(req.uow);
            userRepository.getById(jwt_payload.id).then((user: User) => {
                if(user){
                    return done(null, User.toProfileResponse(user));
                }else {
                    return done(new Error("User not found"), null);
                }
            }).catch(err => {
                return done(err, null);
            });
            // UserClass.getUserById(jwt_payload._id, (err,user) => {
                
            //     if(err){
            //         return done(err, false);
            //     }
            //     if(user) {
            //         return done(null, user);
            //     }else {
            //         return done(null, false);
            //     }
            // });
    }));
}

export = passportStrategy;