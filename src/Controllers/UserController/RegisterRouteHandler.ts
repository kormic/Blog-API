import RegisterUserDTO from "../../models/dto/RegisterUserDTO";
import IUserService from "../../interfaces/IUserService";
import UserService from "../../services/UserService";
import User from "../../models/domain/User";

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