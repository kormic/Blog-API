import * as express from 'express';
import * as passport from 'passport';

import { 
    handleRegisterRequest, 
    handleAuthenticateRequest, 
    handleProfileRequest, 
    handleGetAllUsersRequest, 
    handleGetUserById, 
    handleUploadProfileImageUrlRequest,
    handleUploadProfileImageRequest,
    handelGetUserByPostId,
    handleConfirmEmailRequest
} from '../Controllers/UserController/index';

let router = express.Router();

router.get('/confirmEmail/:token', handleConfirmEmailRequest);
router.post('/register', handleRegisterRequest);
router.post('/authenticate', handleAuthenticateRequest);
router.get('/profile', passport.authenticate('jwt', { session: false }), handleProfileRequest);
router.get('/', passport.authenticate('jwt', { session: false }), handleGetAllUsersRequest);
router.get('/:id', passport.authenticate('jwt', { session: false }), handleGetUserById);
router.get('/byPostId/:postId', handelGetUserByPostId);
router.post('/uploadProfileImageUrl', passport.authenticate('jwt', { session: false }), handleUploadProfileImageUrlRequest);
router.use('/uploadImage', passport.authenticate('jwt', { session: false }), handleUploadProfileImageRequest);

export = router;