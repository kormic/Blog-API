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
import Post from "../../models/domain/Post";
import Category from "../../models/domain/Category";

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

        let categoryRepositoryMock = TypeMoq.Mock.ofType<CategoryRepository>();
        
        categoryRepositoryMock.setup(pRMock => pRMock.addCategory(testAddCategoryDTO)).returns(() => Promise.resolve(resultFromPromise));
        categoryService = new CategoryService(categoryRepositoryMock.object);

        categoryService.addCategory(testAddCategoryDTO).then((result: any) => {
            categoryRepositoryMock.verify(cRMock => cRMock.addCategory(TypeMoq.It.isValue(testAddCategoryDTO)), TypeMoq.Times.once());
            expect(result).to.equal(resultFromPromise);
            done();
        });
    });

    it("should return a Promise<any> correctly when setting a post's category", (done) => {
        let post = new Post(1, "test", "short", "full", 1, 1, new Date().toLocaleString(), "testImageurl");

        let category = new Category(1, 'test', 'desc');

        let resultFromPromise = {
            result: "success"
        }

        let categoryRepositoryMock = TypeMoq.Mock.ofType<CategoryRepository>();
        
        categoryRepositoryMock.setup(pRMock => pRMock.setPostCategory(post.id, category.Id)).returns(() => Promise.resolve(resultFromPromise));
        categoryService = new CategoryService(categoryRepositoryMock.object);

        categoryService.setPostCategory(post.id, category.Id).then((result: any) => {
            categoryRepositoryMock.verify(cRMock => cRMock.setPostCategory(TypeMoq.It.isValue(post.id), TypeMoq.It.isValue(category.Id)), TypeMoq.Times.once());
            expect(result).to.equal(resultFromPromise);
            done();
        });
    });
    it("should return a Promise<Category[]> correctly when getting all categories", (done) => {
        let post = new Post(1, "test", "short", "full", 1, 1, new Date().toLocaleString(), "testImageurl");

        let categoriesFromPromise = {
            result: "success"
        }

        let categoryRepositoryMock = TypeMoq.Mock.ofType<CategoryRepository>();
        
        categoryRepositoryMock.setup(pRMock => pRMock.getPostCategories()).returns(() => Promise.resolve(categoriesFromPromise));
        categoryService = new CategoryService(categoryRepositoryMock.object);

        categoryService.getPostCategories().then((categories: any) => {
            categoryRepositoryMock.verify(cRMock => cRMock.getPostCategories(), TypeMoq.Times.once());
            expect(categories).to.equal(categoriesFromPromise);
            done();
        });
    })
});