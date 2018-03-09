//During the test the env variable is set to test
// process.env.NODE_ENV = 'test';
import * as express from 'express';
import * as jwt from 'jsonwebtoken';
import config = require('config');

//Promisifying
import * as Promise from 'bluebird';
import * as mysql from 'promise-mysql';
import * as sinon from 'sinon';
import { SinonSpy } from 'sinon';
import * as TypeMoq from "typemoq";

//Require the dev-dependencies
import * as chai from 'chai';
import chaiHttp = require('chai-http');
import ServerTest from '../server-test';
import RegisterUserDTO from '../../models/dto/RegisterUserDTO';

import { MysqlError } from 'mysql';
import AddCategoryDTO from '../../models/dto/AddCategoryDTO';
import IUserService from '../../interfaces/IUserService';
import ICategoryService from '../../interfaces/ICategoryService';

let should = chai.should();
chai.use(chaiHttp);

function createTestAddCategoryDTO(): AddCategoryDTO {
    return {
        Name: 'Test Name',
        Description: 'Test Description',
    }
}


class userServiceDouble implements IUserService {
    getAll(): Promise<any> {
        return null;
    }

    getById(id: number): Promise<any> { return null; }

    getByUsername(username: string): Promise<any> { return null; }

    getByEmail(email: string): Promise<any> { return null; }

    insertUser(user: RegisterUserDTO): Promise<any> { return null; }

    comparePassword(candidatePassword: string, hash: string): Promise<any> { return null; }

    setProfileImageUrl(userId: number, profileImageUrl: string): Promise<boolean> { return null };
}

class categoryServiceDouble implements ICategoryService {
    addCategory(newCategory: AddCategoryDTO): Promise<any> { return null; }
}

let serverTest: ServerTest;
let server: express.Application
let mockUserService: IUserService = new userServiceDouble();
let mockCategoryService: ICategoryService = new categoryServiceDouble();
const demoJWT = jwt.sign({ "Id": 1 }, config.secret, { expiresIn: 604800 });

describe('Post routes', () => {

    beforeEach(() => {
        serverTest = new ServerTest(mockUserService, null, mockCategoryService);
        server = serverTest.app;
    });

    afterEach(() => {
        serverTest.closeServer();
    });

    describe('success cases', () => {
    });

});