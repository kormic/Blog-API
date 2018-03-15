import * as express from 'express';
import * as passport from 'passport';
import * as jwt from 'jsonwebtoken';;

import { handleAddCategory, handleSetPostCategory, handleGetPostCategories } from '../Controllers/CategoryController/index';

let router = express.Router();

router.post('/add', passport.authenticate('jwt', { session: false }), handleAddCategory);
router.post('/setToPost', passport.authenticate('jwt', { session: false }), handleSetPostCategory);
router.get('/', handleGetPostCategories);

export = router;