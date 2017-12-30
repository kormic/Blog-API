import Role from '../models/domain/Role';
import * as express from 'express';
import * as passport from 'passport';
import * as jwt from 'jsonwebtoken';
import config = require('config');
import IUserService from '../interfaces/IUserService';
import UserService from '../services/UserService';
import User from '../models/domain/user';
import RegisterUserDTO from '../models/dto/RegisterUserDTO';
import ProfileUserResponseDTO from '../models/dto/ProfileUserResponseDTO';

let router = express.Router();

//Register
router.post('/register', (req, res, next) => {

    let newUser = <RegisterUserDTO>req.body;
    
    try {
        let userService: IUserService = new UserService(req.uow);
        
        // userService.insertUserCallback(newUser, (result) => {
        //     res.json({ success: true, msg: "User registered" });
        // });

        userService.getByUsername(newUser.username)
            .then((user:User) => {
                
                if(!user) {
                    userService.getByEmail(newUser.email).then(user => {
                        if(!user) {
                            userService.insertUser(newUser)
                                .then((result) => {
                                    res.json({
                                                success: true, 
                                                msg: "User registered",
                                                userId: result.insertId 
                                            });
                                })
                                .catch(err => {
                                    res.json({ errorMessage: err.message, errorStackTrace: err.stack });
                                });
                        }else {
                            res.json({ success: false, msg: "This email already exists" });
                        }
                    });
                }else {
                    res.json({ success: false, msg: "This username already exists" });
                }
            })
        
    }
    catch(err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }

    // UserClass.getUserByUsername(newUser.first_name, (err, user) => {
    //     if (err) {
    //         res.json({ sucess: false, msg: err });
    //     } else {
    //         if (user === null) {
    //             UserClass.getUserByEmail(newUser.email, (err, user) => {
    //                 if (err) {
    //                     res.json({ success: false, msg: err });
    //                 } else {
    //                     if (user === null) {
    //                         UserClass.addUser(newUser, (err, user) => {
    //                             if (err) {
    //                                 res.json({ success: false, msg: "Failed to register user" });
    //                             } else {
    //                                 res.json({ success: true, msg: "User registered" });
    //                             }
    //                         })
    //                     } else {
    //                         res.json({ success: false, msg: "This email already exists" });
    //                     }
    //                 }
    //             })
    //         } else {
    //             res.json({ success: false, msg: "This username already exists" });
    //         }
    //     }
    // })
});

//Authenticate
router.post('/authenticate', (req, res, next) => {
    const username = req.body.username;
    const password = req.body.password;


    try {
        let userService: IUserService = new UserService(req.uow);
        
        userService.getByUsername(username).then((result: any[]) => {
            if(result.length === 1) {
                userService.comparePassword(password, result[0].password).then(isMatch => {
                    if(isMatch) {
                        const token = jwt.sign( {"id":result[0].Id}, config.secret, {
                            expiresIn: 604800 //1 week
                        });
                        res.json({
                            success: true,
                            token: 'JWT ' + token
                        });
                    }else {
                        return res.json({ success: false, msg: "Wrong Password" });
                    }
                }).catch(err => {
                    res.json({ errorMessage: err.message, errorStackTrace: err.stack });
                });
            }
        }).catch(err => {
            res.json({ errorMessage: err.message, errorStackTrace: err.stack });
        });

    }
    catch(err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
    // UserClass.getUserByUsername(username, (err, user) => {
    //     if (err) {
    //         throw err;
    //     }
    //     if (!user) {
    //         return res.json({ success: false, msg: 'User not found' });
    //     }
    //     UserClass.comparePassword(password, user.password, (err, isMatch) => {
    //         if (err) {
    //             throw err;
    //         }
    //         if (isMatch) {
    //             const token = jwt.sign(user.toObject(), config.secret, {
    //                 expiresIn: 604800 //1 week
    //             });
    //             res.json({
    //                 success: true,
    //                 token: 'JWT ' + token
    //             })
    //         } else {
    //             return res.json({ success: false, msg: "Wrong Password" });
    //         }
    //     })
    // })
});

//Profile
router.get('/profile', passport.authenticate('jwt', { session: false }), (req, res, next) => {
    res.json({"user": <ProfileUserResponseDTO>req.user});
});

router.get('/', passport.authenticate('jwt', { session: false }), (req, res, next) => {
    try {
        let userService: IUserService = new UserService(req.uow);
        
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

router.get('/:id', passport.authenticate('jwt', { session: false }), (req, res, next) => {
    try {
        let userService: IUserService = new UserService(req.uow);
        
        userService.getById(req.params.id)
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