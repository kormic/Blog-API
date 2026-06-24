import { Request } from 'express';
import {
  ExtractJwt,
  Strategy as JwtStrategy,
  StrategyOptionsWithRequest
} from 'passport-jwt';
import { PassportStatic } from 'passport';

import User from '@models/User/User';
import IUserRepository from '@repos/User/IUserRepository';

export const passportFactory =
  (userRepository: IUserRepository) => (passport: PassportStatic) => {
    const extractJwt = ExtractJwt;
    const secret = process.env.secret;

    if (!secret) {
      throw new Error('The secret environment variable is required');
    }

    const options: StrategyOptionsWithRequest = {
      jwtFromRequest: extractJwt.fromAuthHeaderWithScheme('jwt'),
      secretOrKey: secret,
      passReqToCallback: true
    };

    passport.use(
      new JwtStrategy(options, (req: Request, jwt_payload, done) => {
        if (jwt_payload.email) {
          userRepository
            .getByEmail(jwt_payload.email)
            .then((user: User) => {
              if (user) {
                req.user = { ...user };

                return done(null, User.toProfileResponse(user));
              } else {
                return done(new Error('User not found'), null);
              }
            })
            .catch((err) => {
              return done(err, null);
            });
        } else {
          userRepository
            .getById(jwt_payload.Id)
            .then((user: User) => {
              if (user) {
                req.user = { ...user };

                return done(null, User.toProfileResponse(user));
              } else {
                return done(new Error('User not found'), null);
              }
            })
            .catch((err) => {
              return done(err, null);
            });
        }
      })
    );
  };
