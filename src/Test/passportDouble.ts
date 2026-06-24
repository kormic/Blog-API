import {
  ExtractJwt,
  Strategy as JwtStrategy,
  StrategyOptionsWithRequest
} from 'passport-jwt';

import User from '../Domain/Models/User/User';
import Role from '../Domain/Models/Role/Role';

const demoUser = new User(
  1,
  Role.Human,
  't',
  't',
  't@t.com',
  't',
  'dascdsc',
  'adfa',
  'acvavd',
  12123,
  '',
  new Date()
);

function passportStrategyDouble(passport) {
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
    new JwtStrategy(options, (req, jwt_payload, done) => {
      if (req.body.testRole) {
        demoUser.role = req.body.testRole;
      } else {
        demoUser.role = Role.Human;
      }
      done(null, User.toProfileResponse(demoUser));
    })
  );
}

export default passportStrategyDouble;
