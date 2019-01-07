import * as jwt from 'jsonwebtoken';
import config = require('config');
import RegisterUserDTO from '../../../Domain/Dtos/User/RegisterUserDTO';
import User from '../../../Domain/Models/User/User';
import MailOptions from '../../../Domain/Dtos/MailOptionsDTO';
import IUserService from '../../../Application.Services/User/IUserService';
import UserService from '../../../Application.Services/User/UserService';
import INodeMailerWrapper from '../../../Helpers/NodeMailer/INodeMailerWrapper';


export function handleRegisterRequest(req, res) {
    try {
        let newUser = <RegisterUserDTO>req.body;
        
        if (newUser.username.length < 3) {
            return res.json({ success: false, msg: "Username must have at least 3 characters." });
        }

        if (newUser.password.length < 8) {
            return res.json({ success: false, msg: "Password must have at least 8 characters." });
        }

        let userService: IUserService = <UserService>req.userService;

        userService.getByUsername(newUser.username)
            .then((user: User) => {
                if (!user) {
                    userService.getByEmail(newUser.email).then(user => {
                        if (!user) {
                            userService.insertUser(newUser)
                                .then((result) => {

                                    let nodeMailer = <INodeMailerWrapper>req.nodeMailerWrapper;
                                    const token = jwt.sign({ "Id": result.insertId }, config['confirmEmailSecret'], {
                                        expiresIn: '1d'
                                    });
                                    let mailOptions: MailOptions = {
                                        from: '"KomicGR" <info@komic.gr>',
                                        to: newUser.email,
                                        subject: "Confirmation Email",
                                        text: "Please confirm your email by clicking the link",
                                        html:   `<p>
                                                    Please confirm your email by clicking this <a href='${process.env.BACKEND_URL || 'http://api.komic.gr'}/users/confirmEmail/${token}'>link</a>
                                                </p>
                                                <i>This link will be active for 24 hours</i>`
                                    }
                                    nodeMailer.sendEmail(mailOptions);
                                    return res.json({
                                        success: true,
                                        msg: "User registered",
                                        userId: result.insertId
                                    });
                                })
                                .catch(err => {
                                    return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
                                });
                        } else {
                            return res.json({ success: false, msg: "This email already exists" });
                        }
                    });
                } else {
                    return res.json({ success: false, msg: "This username already exists" });
                }
            });
    }
    catch (err) {
        return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}