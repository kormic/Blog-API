import "reflect-metadata";
//Test helpers
import * as chai from "chai";
let expect = chai.expect;

import * as mysql from 'promise-mysql';

import CategoryService from '../../Application.Services/Category/CategoryService';
import CategoryRepository from '../../DataAccess/Sql/Repositories/Category/CategoryRepository';

import AddCategoryDTO from "../../Domain/Dtos/Category/AddCategoryDTO";
import Post from "../../Domain/Models/Post/Post";
import Category from "../../Domain/Models/Category/Category";

var pool: any;
var connection: any;
var categoryService: CategoryService;

describe.skip("Category Service", () => {
    it("should return a Promise<any> correctly when calling add category", (done) => {
        // let testAddCategoryDTO: AddCategoryDTO = {
        //     Name: "Test Name",
        //     Description: "Test Description"
        // }

        // let resultFromPromise = {
        //     result: "success"
        // }

        // let categoryRepositoryMock = TypeMoq.Mock.ofType<CategoryRepository>();
        
        // categoryRepositoryMock.setup(pRMock => pRMock.addCategory(testAddCategoryDTO)).returns(() => Promise.resolve(resultFromPromise));
        // categoryService = new CategoryService(categoryRepositoryMock.object);

        // categoryService.addCategory(testAddCategoryDTO).then((result: any) => {
        //     categoryRepositoryMock.verify(cRMock => cRMock.addCategory(TypeMoq.It.isValue(testAddCategoryDTO)), TypeMoq.Times.once());
        //     expect(result).to.equal(resultFromPromise);
            done();
        // });
    });

    it("should return a Promise<any> correctly when setting a post's category", (done) => {
        // let post = new Post(1, "test", "short", "full", 1, 1, new Date().toLocaleString(), "testImageurl");

        // let category = new Category(1, 'test', 'desc');

        // let resultFromPromise = {
        //     result: "success"
        // }

        // let categoryRepositoryMock = TypeMoq.Mock.ofType<CategoryRepository>();
        
        // categoryRepositoryMock.setup(pRMock => pRMock.setPostCategory(post.id, category.Id)).returns(() => Promise.resolve(resultFromPromise));
        // categoryService = new CategoryService(categoryRepositoryMock.object);

        // categoryService.setPostCategory(post.id, category.Id).then((result: any) => {
        //     categoryRepositoryMock.verify(cRMock => cRMock.setPostCategory(TypeMoq.It.isValue(post.id), TypeMoq.It.isValue(category.Id)), TypeMoq.Times.once());
        //     expect(result).to.equal(resultFromPromise);
            done();
        // });
    });
    it("should return a Promise<Category[]> correctly when getting all categories", (done) => {
        // let post = new Post(1, "test", "short", "full", 1, 1, new Date().toLocaleString(), "testImageurl");

        // let categoriesFromPromise = {
        //     result: "success"
        // }

        // let categoryRepositoryMock = TypeMoq.Mock.ofType<CategoryRepository>();
        
        // categoryRepositoryMock.setup(pRMock => pRMock.getPostCategories()).returns(() => Promise.resolve(categoriesFromPromise));
        // categoryService = new CategoryService(categoryRepositoryMock.object);

        // categoryService.getPostCategories().then((categories: any) => {
        //     categoryRepositoryMock.verify(cRMock => cRMock.getPostCategories(), TypeMoq.Times.once());
        //     expect(categories).to.equal(categoriesFromPromise);
            done();
        // });
    });
});