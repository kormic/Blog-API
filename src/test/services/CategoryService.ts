//Test helpers
import * as TypeMoq from "typemoq";
import * as chai from "chai";
let expect = chai.expect;

//Promisifying
import * as Promise from 'bluebird';
import * as mysql from 'promise-mysql';

import CategoryService from '../../services/CategoryService';
import CategoryRepository from '../../repositories/CategoryRepository';

import { MysqlError } from 'mysql';
import Role from "../../models/domain/Role";
import AddCategoryDTO from "../../models/dto/AddCategoryDTO";

var pool: any;
var connection: any;
var categoryService: CategoryService;

describe("Category Service", () => {
    it("should return a Promise<any> correctly when calling add category", (done) => {
        let testAddCategoryDTO: AddCategoryDTO = {
            Name: "Test Name",
            Description: "Test Description"
        }

        let resultFromPromise = {
            result: "success"
        }

        // let postRepository = new PostRepository(uow);
        let categoryRepositoryMock = TypeMoq.Mock.ofType<CategoryRepository>();
        
        categoryRepositoryMock.setup(pRMock => pRMock.addCategory(testAddCategoryDTO)).returns(() => Promise.resolve(resultFromPromise));
        categoryService = new CategoryService(categoryRepositoryMock.object);

        categoryService.addCategory(testAddCategoryDTO).then((result: any) => {
            categoryRepositoryMock.verify(cRMock => cRMock.addCategory(TypeMoq.It.isValue(testAddCategoryDTO)), TypeMoq.Times.once());
            expect(result).to.equal(resultFromPromise);
            done();
        });
    })
});