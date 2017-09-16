const express = require('express');
const router = express.Router();
const User = require('../models/users');
const passport = require('passport');
const jwt = require('jsonwebtoken');
const config = require('config');

//Register
router.post('/register', (req, res, next) => {
    let newUser = new User({
        role: 'human',
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        email: req.body.email,
        username: req.body.username,
        password: req.body.password,
        address: req.body.address,
        mobile: req.body.mobile,
        registration_date: Date.now(),
        posts: [],
        favourites: []
    });

    User.getUserByUsername(newUser.name, (err, user) => {
        if (err) {
            res.json({ sucess: false, msg: err });
        } else {
            if (user === null) {
                User.getUserByEmail(newUser.email, (err, user) => {
                    if (err) {
                        res.json({ success: false, msg: err });
                    } else {
                        if (user === null) {
                            User.addUser(newUser, (err, user) => {
                                if (err) {
                                    console.log(err);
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

    User.getUserByUsername(username, (err, user) => {
        if (err) {
            throw err;
        }
        if (!user) {
            return res.json({ success: false, msg: 'User not found' });
        }
        User.comparePassword(password, user.password, (err, isMatch) => {
            if (err) {
                throw err;
            }
            if (isMatch) {
                const token = jwt.sign(user, config.secret, {
                    expiresIn: 604800 //1 week
                });
                res.json({
                    success: true,
                    token: 'JWT ' + token,
                    user: {
                        id: user._id,
                        name: user.name,
                        username: user.username,
                        email: user.email
                    }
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

module.exports = router;