import IUnitOfWork from "../../../config/unitOfWork/IUnitOfWork";
import UserRepository from "../../repositories/UserRepository";
import UserService from "../../services/UserService";

export class UserController {
    static attachUserRepository(req, res, next) {
        req.repo = new UserRepository(<IUnitOfWork>req.uow);
    }
    static  attachUserService(req, res) {
        req.userService = new UserService(<UserRepository>req.repo);
    }
}