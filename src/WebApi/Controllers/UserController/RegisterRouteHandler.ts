import * as jwt from 'jsonwebtoken';
import config = require('config');
import RegisterUserDTO from '../../../Domain/Dtos/User/RegisterUserDTO';
import User from '../../../Domain/Models/User/User';
import MailOptions from '../../../Domain/Dtos/MailOptionsDTO';
import IUserService from '../../../Application.Services/User/IUserService';
import UserService from '../../../Application.Services/User/UserService';
import INodeMailerWrapper from '../../../Helpers/NodeMailer/INodeMailerWrapper';


export async function handleRegisterRequest(req, res) {
        const newUser = <RegisterUserDTO>req.body;
        
        if (newUser.username.length < 3) {
            return res.json({ success: false, msg: "Username must have at least 3 characters." });
        }

        if (newUser.password.length < 8) {
            return res.json({ success: false, msg: "Password must have at least 8 characters." });
        }

        let userService: IUserService = <UserService>req.userService;

        const userByUserName = await userService.getByUsername(newUser.username);

        if (!userByUserName) {
            const userByEmail = await userService.getByEmail(newUser.email);
            
            if (!userByEmail) {
                const insertedUser = await userService.insertUser(newUser);

                let nodeMailer = <INodeMailerWrapper>req.nodeMailerWrapper;
                const token = jwt.sign({ "Id": insertedUser.insertId }, config['confirmEmailSecret'], {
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
                    userId: insertedUser.insertId
                });
                    
            } else {
                return res.json({ success: false, msg: "This email already exists" });
            }
        } else {
            return res.json({ success: false, msg: "This username already exists" });
        }
}