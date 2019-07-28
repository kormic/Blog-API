import { Request, Response } from 'express';
import INodeMailerWrapper from '../../../Helpers/NodeMailer/INodeMailerWrapper';
import MailOptions from '../../../Domain/Dtos/MailOptionsDTO';
import IUserService from '../../../Application.Services/User/IUserService';
import User from '../../../Domain/Models/User/User';
let config = require('config');

export async function handleSendEmailRequest(req: Request, res: Response, userService: IUserService, nodeMailerWrapper: INodeMailerWrapper, jwt: any): Promise<boolean> {
    const email = req.body.email;
    const user: User = await userService.getByEmail(email);

    if (user) {
        const token = jwt.sign({ "email": user.email }, config['restorePasswordSecret'], {
            expiresIn: '5m'
        });
        const mailOptions: MailOptions = {
            from: '"KomicGR" <info@komic.gr>',
            to: user.email,
            subject: "Reset Password",
            text: "Click this link to reset your password",
            html: `<p>You can reset your password by clicking this <a href='${process.env.BACKEND_URL || 'http://api.komic.gr'}/users/restorePassword/${token}'>link</a></p><i>This link will be active for 5 minutes</i>`
        }
        
        nodeMailerWrapper.sendEmail(mailOptions);
        
        return true;
    }

    return false;
}