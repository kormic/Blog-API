//Test helpers
import * as TypeMoq from "typemoq";
import * as chai from "chai";
let expect = chai.expect;

//Promisifying
import * as Promise from 'bluebird';
import * as mysql from 'promise-mysql';

import CategoryService from '../../services/CategoryService';

import { MysqlError } from 'mysql';
import Role from "../../models/domain/Role";

var pool: any;
var connection: any;
var categoryService: CategoryService;

describe("Category Service", () => {
    
});