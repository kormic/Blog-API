import * as jwt from 'jsonwebtoken';
import IUserService from '../../../Application.Services/User/IUserService';
import { Request, Response } from 'express';
let config = require('config');

export async function handleConfirmEmailRequest(req: Request, res: Response, userService: IUserService) {
    const verified = jwt.verify(req.params.token, config.confirmEmailSecret)
    const userId = verified.Id;

    const confirm = await userService.setConfirmedEmail(userId, true);

    if (confirm) {
        return res.redirect('http://www.komic.gr');
    } else {
        return res.redirect('http://www.komic.gr/whoops');
    }
}