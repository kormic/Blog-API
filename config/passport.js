"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var passport_jwt_1 = require("passport-jwt");
var users_1 = require("../src/models/users");
var config = require("config");
function pass(passport) {
    var extractJwt = passport_jwt_1.ExtractJwt;
    var options = {
        jwtFromRequest: extractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey: config.secret
    };
    passport.use(new passport_jwt_1.Strategy(options, function (jwt_payload, done) {
        users_1.UserClass.getUserById(jwt_payload._doc._id, function (err, user) {
            if (err) {
                return done(err, false);
            }
            if (user) {
                return done(null, user);
            }
            else {
                return done(null, false);
            }
        });
    }));
}
exports.pass = pass;
