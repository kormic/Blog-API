import * as express from 'express';
import * as passport from 'passport';
import * as jwt from 'jsonwebtoken';;

import { handleAddCategory } from '../Controllers/CategoryController/AddCategoryHandler';

let router = express.Router();

router.post('/add', passport.authenticate('jwt', { session: false }), handleAddCategory);

export = router;