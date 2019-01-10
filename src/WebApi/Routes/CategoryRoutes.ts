import * as express from 'express';
import * as passport from 'passport';

import { handleAddCategory, handleSetPostCategory, handleGetPostCategories } from '../Controllers/CategoryController/index';
import { httpPost, httpGet, controller } from 'inversify-express-utils';
import { Request, Response } from 'express';

@controller('/categories')
class CategoryRoutes {
    
    constructor() {
    }

    @httpGet('/')
    async getPostCategories(req: Request, res: Response) {
        try {
            await handleGetPostCategories(req, res);
        } catch (err) {
            return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpPost('/add', passport.authenticate('jwt', { session: false }))
    async addCategory(req: Request, res: Response) {
        try {
            await handleAddCategory(req, res);
        } catch (err) {
            return res.send({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpPost('/setToPost', passport.authenticate('jwt', { session: false }))
    async setCategoryToPost(req: Request, res: Response) {
        try {
            await handleSetPostCategory(req, res);
        } catch (err) {
            return res.send({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }
}