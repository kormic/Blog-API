import { ExtractJwt, Strategy as JwtStrategy, StrategyOptions } from 'passport-jwt';
import { UserClass } from '../src/models/users';
import * as config from 'config';

export function passportStrategy(passport){
    let extractJwt = ExtractJwt;
    let options: StrategyOptions = {
        jwtFromRequest: extractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey: config.secret
    };
    
    passport.use(new JwtStrategy(options, (jwt_payload, done) => {
        UserClass.getUserById(jwt_payload._doc._id, (err,user) => {
            if(err){
                return done(err, false);
            }
            if(user) {
                return done(null, user);
            }else {
                return done(null, false);
            }
        });
    }));
}