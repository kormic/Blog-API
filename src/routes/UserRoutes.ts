import { Role } from '../models/domain/Role';
import * as express from 'express';
import { UserModel, UserClass } from '../models/domain/users';
import * as passport from 'passport';
import * as jwt from 'jsonwebtoken';
import config = require('config');
import UserService from '../services/UserService';

let router = express.Router();

//Register
router.post('/register', (req, res, next) => {
    let newUser = new UserModel({
        role: Role.Human,
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        email: req.body.email,
        username: req.body.username,
        password: req.body.password,
        job_desc: req.body.job_desc,
        address: req.body.address,
        mobile: req.body.mobile,
        registration_date: new Date(),
        posts: [],
        favourites: [],
        friends: []
    });

    UserClass.getUserByUsername(newUser.first_name, (err, user) => {
        if (err) {
            res.json({ sucess: false, msg: err });
        } else {
            if (user === null) {
                UserClass.getUserByEmail(newUser.email, (err, user) => {
                    if (err) {
                        res.json({ success: false, msg: err });
                    } else {
                        if (user === null) {
                            UserClass.addUser(newUser, (err, user) => {
                                if (err) {
                                    res.json({ success: false, msg: "Failed to register user" });
                                } else {
                                    res.json({ success: true, msg: "User registered" });
                                }
                            })
                        } else {
                            res.json({ success: false, msg: "This email already exists" });
                        }
                    }
                })
            } else {
                res.json({ success: false, msg: "This username already exists" });
            }
        }
    })
});

//Authenticate
router.post('/authenticate', (req, res, next) => {
    const username = req.body.username;
    const password = req.body.password;

    UserClass.getUserByUsername(username, (err, user) => {
        if (err) {
            throw err;
        }
        if (!user) {
            return res.json({ success: false, msg: 'User not found' });
        }
        UserClass.comparePassword(password, user.password, (err, isMatch) => {
            if (err) {
                throw err;
            }
            if (isMatch) {
                const token = jwt.sign(user.toObject(), config.secret, {
                    expiresIn: 604800 //1 week
                });
                res.json({
                    success: true,
                    token: 'JWT ' + token
                })
            } else {
                return res.json({ success: false, msg: "Wrong Password" });
            }
        })
    })
});

//Profile
router.get('/profile', passport.authenticate('jwt', { session: false }), (req, res, next) => {
    res.json({ user: req.user });
});

router.get('/', (req, res, next) => {
    try {
        let userService = new UserService(req.uow);
        
        userService.getAll()
        .then(users => {
            res.json(users);
        })
        .catch(err => {
            res.json({ errorMessage: err.message, errorStackTrace: err.stack });
        });
    }
    catch(err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
})

export = router;