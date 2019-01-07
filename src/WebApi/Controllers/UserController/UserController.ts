import UserRepository from "../../../repositories/UserRepository";
import IUnitOfWork from "../../../../config/unitOfWork/IUnitOfWork";
import UserService from "../../../Application.Services/User/UserService";

export class UserController {
    static attachUserRepository(req, res, next) {
        req.userRepo = new UserRepository(<IUnitOfWork>req.uow);
    }
    static  attachUserService(req, res) {
        req.userService = new UserService(<UserRepository>req.userRepo);
    }
}