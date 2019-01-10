import * as jwt from 'jsonwebtoken';
import IUserService from '../../../Application.Services/User/IUserService';
let config = require('config');

export async function handleConfirmEmailRequest(req, res) {
    const verified = jwt.verify(req.params.token, config.confirmEmailSecret)
    let userService: IUserService = req.userService;
    let userId = verified.Id;

    const confirm = await userService.setConfirmedEmail(userId, true);
    
    return res.redirect('http://www.komic.gr');
}