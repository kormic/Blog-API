import * as jwt from 'jsonwebtoken';
import config = require('config');
import User from '../../../Domain/Models/User/User';
import IUserService from '../../../Application.Services/User/IUserService';
import UserService from '../../../Application.Services/User/UserService';

export function handleAuthenticateRequest(req, res, next) {
    const username = req.body.username;
    const password = req.body.password;

    try {
        let userService: IUserService = <UserService>req.userService;

        userService.getByUsername(username).then((result: User) => {
            if (result) {
                if(!result.confirmed) {
                    return res.json({ success: false, msg: "Please confirm your email" });
                }
                userService.comparePassword(password, result.password).then(isMatch => {
                    if (isMatch) {
                        const token = jwt.sign({ "Id": result.Id }, config['secret'], {
                            expiresIn: 604800 //1 week
                        });
                        return res.json({
                            success: true,
                            token: 'JWT ' + token
                        });
                    } else {
                        return res.json({ success: false, msg: "Wrong Credentials" });
                    }
                }).catch(err => {
                    return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
                });
            } else {
                return res.json({ success: false, msg: "User doesn't exist" });
            }
        }).catch(err => {
            return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
        });

    }
    catch (err) {
        return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}