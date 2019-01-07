import * as mysql from 'mysql';
import ICategoryRepository from './ICategoryRepository';
import IUnitOfWork from '../../../../../config/unitOfWork/IUnitOfWork';
import AddCategoryDTO from '../../../../Domain/Dtos/Category/AddCategoryDTO';
import Category from '../../../../Domain/Models/Category/Category';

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

    setPostCategory(postId: number, categoryId: number): Promise<any> {
        let sql = "INSERT INTO `Posts_Categories` (`Post_id`, `Category_id`) values(?,?) ON DUPLICATE KEY UPDATE `Category_id` = ?";
        let inserts = [postId, categoryId, categoryId];
        sql = mysql.format(sql, inserts);

        return this.uow.query(sql)
            .then(result => {
                return result;
            }).catch(err => {
                throw err;
            });
    }

    getPostCategories(): Promise<Category[]> {
        let sql = "SELECT c.Id, c.Name, c.Description FROM `Categories` c";
        let inserts = [];
        sql = mysql.format(sql, inserts);

        return this.uow.query(sql)
            .then(result => {
                return <Category[]>result;
            }).catch(err => {
                throw err;
            });
    }
}

export default CategoryRepository;