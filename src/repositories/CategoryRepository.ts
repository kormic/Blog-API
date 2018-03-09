import IUnitOfWork from "../../config/unitOfWork/IUnitOfWork";
import ICategoryRepository from "../interfaces/ICategoryRepository";
import * as mysql from 'mysql';
import Category from '../models/domain/Category';
import AddCategoryDTO from "../models/dto/AddCategoryDTO";

class CategoryRepository implements ICategoryRepository {

    private uow: IUnitOfWork;

    constructor(uow: IUnitOfWork) {
        this.uow = uow;
    }

}

export default CategoryRepository;