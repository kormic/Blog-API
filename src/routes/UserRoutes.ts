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
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';
import UserRepository from '../repositories/UserRepository';

let router = express.Router();

//Register
router.post('/register', (req, res, next) => {

    try {
        let newUser = <RegisterUserDTO>req.body;
        let uow = <IUnitOfWork>req.uow;
        let userRepository = new UserRepository(uow);
        let userService: IUserService = new UserService(userRepository);
        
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
});

//Authenticate
router.post('/authenticate', (req, res, next) => {
    const username = req.body.username;
    const password = req.body.password;

    try {
        let uow = <IUnitOfWork>req.uow;
        let userRepository = new UserRepository(uow);
        let userService: IUserService = new UserService(userRepository);
        
        userService.getByUsername(username).then((result: User) => {
            if(result) {
                userService.comparePassword(password, result.password).then(isMatch => {
                    if(isMatch) {
                        const token = jwt.sign( {"Id":result.Id}, config.secret, {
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
            }else {
                res.json({ success: false, msg: "User doesn't exist" });
            }
        }).catch(err => {
            res.json({ errorMessage: err.message, errorStackTrace: err.stack });
        });

    }
    catch(err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
});

//Profile
router.get('/profile', passport.authenticate('jwt', { session: false }), (req, res, next) => {
    res.json({"user": <ProfileUserResponseDTO>req.user});
});

router.get('/', passport.authenticate('jwt', { session: false }), (req, res, next) => {
    try {
        let uow = <IUnitOfWork>req.uow;
        let userRepository = new UserRepository(uow);
        let userService: IUserService = new UserService(userRepository);
        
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
        let uow = <IUnitOfWork>req.uow;
        let userRepository = new UserRepository(uow);
        let userService: IUserService = new UserService(userRepository);
        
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