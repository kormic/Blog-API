import { ExtractJwt, Strategy as JwtStrategy, StrategyOptions } from 'passport-jwt';
import { UserClass } from '../src/models/domain/users';
import config = require('config');

function passportStrategy(passport){
    let extractJwt = ExtractJwt;
    let options: StrategyOptions = {
        jwtFromRequest: extractJwt.fromAuthHeaderWithScheme('jwt'),
        secretOrKey: config.secret
    };
    
    passport.use(new JwtStrategy(options, (jwt_payload, done) => {
        UserClass.getUserById(jwt_payload._id, (err,user) => {
            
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

export = passportStrategy;