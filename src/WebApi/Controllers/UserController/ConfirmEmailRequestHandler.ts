import * as jwt from 'jsonwebtoken';
import IUserService from '../../../Application.Services/User/IUserService';
let config = require('config');

export function handleConfirmEmailRequest(req, res) {
    try {
        const verified = jwt.verify(req.params.token, config.confirmEmailSecret)
        let userService: IUserService = req.userService;
        let userId = verified.Id;
        userService.setConfirmedEmail(userId, true).then((result: boolean) => {
            return res.redirect('http://www.komic.gr');
        }).catch((error) => {
            return res.send('<h1>Confirm update failed...</h1>')
        });
    } catch (error) {
        return res.send('<h1>Confirmation failed...</h1>')
    }
}