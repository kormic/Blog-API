import * as jwt from 'jsonwebtoken';
import config = require('config');
import User from '../../../Domain/Models/User/User';
import IUserService from '../../../Application.Services/User/IUserService';
import UserService from '../../../Application.Services/User/UserService';
import { Request, Response } from 'express';

export async function handleAuthenticateRequest(req: Request, res: Response) {
    const username = req.body.username;
    const password = req.body.password;

    let userService: IUserService = <UserService>req['userService'];

    const user: User = await userService.getByUsername(username);

    if(!user) {
        return res.send({ success: false, msg: "User doesn't exist" });
    }

    if(user && !user.confirmed) {
        return res.send({ success: false, msg: "Please confirm your email" });
    }
    
    const isMatch = userService.comparePassword(password, user.password);
    if (isMatch) {
        const token = jwt.sign({ "Id": user.Id }, config['secret'], {
            expiresIn: 604800 //1 week
        });
        return res.send({
            success: true,
            token: 'JWT ' + token
        });
    } else {
        return res.send({ success: false, msg: "Wrong Credentials" });
    }
}