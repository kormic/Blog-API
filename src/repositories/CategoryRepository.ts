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

    addCategory(newCategory: AddCategoryDTO): Promise<any> {
        let sql = "INSERT INTO Categories (Name, Description) values(?,?)";
        let inserts = [newCategory.Name, newCategory.Description];
        sql = mysql.format(sql, inserts);
        return this.uow.query(sql).then(result => {
            return result;
        });
    }

}

export default CategoryRepository;