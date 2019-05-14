import config = require('config');
import User from '../../../Domain/Models/User/User';
import IUserService from '../../../Application.Services/User/IUserService';
import { Request, Response } from 'express';

export async function handleAuthenticateRequest(
        req: Request, 
        res: Response, 
        userService: IUserService, 
        jwt
    ): Promise<{ success: boolean, msg?: string, token?: string }> {
    const username = req.body.username;
    const password = req.body.password;
        
    const user: User = await userService.getByUsername(username);

    if(!user) {
        return { success: false, msg: "User doesn't exist" };
    }

    if(user && !user.confirmed) {
        return { success: false, msg: "Please confirm your email" };
    }
    
    const isMatch = await userService.comparePassword(password, user.password);
    if (isMatch) {
        const token = jwt.sign(
                { 
                    Id: user.Id 
                },
                config['secret'], 
                {
                    expiresIn: 604800 //1 week
                }
            );
        return {
            success: true,
            token: 'JWT ' + token
        };
    } else {
        return { success: false, msg: "Wrong Credentials" };
    }
}