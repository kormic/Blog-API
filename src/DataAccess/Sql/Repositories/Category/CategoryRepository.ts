import * as mysql from 'mysql';
import ICategoryRepository from './ICategoryRepository';
import AddCategoryDTO from '../../../../Domain/Dtos/Category/AddCategoryDTO';
import Category from '../../../../Domain/Models/Category/Category';
import IUnitOfWork from '../../../../UnitOfWork/IUnitOfWork';
import { injectable, inject } from 'inversify';
import TYPES from '../../../../Helpers/DI/Types';

@injectable()
class CategoryRepository implements ICategoryRepository {

    constructor(@inject(TYPES.IUnitOfWork) private uow: IUnitOfWork) { }

    addCategory(newCategory: AddCategoryDTO): Promise<any> {
        let sql = "INSERT INTO Categories (Name, Description) values(?,?)";
        let inserts = [newCategory.Name, newCategory.Description];
        sql = mysql.format(sql, inserts);
        return this.uow.query(sql).then(result => {
            this.uow.release();

            return result;
        });
    }

    setPostCategory(postId: number, categoryId: number): Promise<any> {
        let sql = "INSERT INTO `posts_categories` (`Post_id`, `Category_id`) values(?,?) ON DUPLICATE KEY UPDATE `Category_id` = ?";
        let inserts = [postId, categoryId, categoryId];
        sql = mysql.format(sql, inserts);

        return this.uow.query(sql)
            .then(result => {
                this.uow.release();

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
                this.uow.release();
                
                return <Category[]>result;
            }).catch(err => {
                console.log(err);
                throw err;
            });
    }
}

export default CategoryRepository;