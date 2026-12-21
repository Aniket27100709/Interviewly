const {Router} = require('express');
const authRouter=Router();
const authController=require('../controller/auth.controller');
const { authUser } = require('../middleware/auth.middleware');
authRouter.post('/register',authController.registerUserController);
authRouter.post('/login',authController.loginUserController);
authRouter.post('/logout',authController.logoutUserController);
authRouter.get('/get-me',authUser,authController.getMeController);
module.exports=authRouter;