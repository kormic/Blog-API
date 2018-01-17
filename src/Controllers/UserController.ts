import IUserRepository from "../interfaces/IUserRepository";
import RegisterUserDTO from "../models/dto/RegisterUserDTO";
import User from "../models/domain/user";
import IUnitOfWork from "../../config/unitOfWork/IUnitOfWork";
import UserRepository from "../repositories/UserRepository";
import IUserService from "../interfaces/IUserService";
import UserService from "../services/UserService";


class UserController {
    static attachUserRepository(req, res, next) {
        req.repo = new UserRepository(<IUnitOfWork>req.uow);
    }
    static  attachUserService(req, res) {
        req.service = new UserService(<UserRepository>req.repo);
    }
    static handleRegisterRequest(req, res) {
        try {
            let newUser = <RegisterUserDTO>req.body;
            
            if (newUser.username.length < 3) {
                res.json({ success: false, msg: "Username must have at least 3 characters." });
            }
    
            if (newUser.password.length < 8) {
                res.json({ success: false, msg: "Password must have at least 8 characters." });
            }
    
            let userService: IUserService = <UserService>req.service;
    
            userService.getByUsername(newUser.username)
                .then((user: User) => {
                    if (!user) {
                        userService.getByEmail(newUser.email).then(user => {
                            if (!user) {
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
                            } else {
                                res.json({ success: false, msg: "This email already exists" });
                            }
                        });
                    } else {
                        res.json({ success: false, msg: "This username already exists" });
                    }
                });
        }
        catch (err) {
            res.json({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }
}

export default UserController;