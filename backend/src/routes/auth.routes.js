const {Router} = require("express")
const authController = require("../controllers/auth.controller")
const authMiddleware = require("../middlewares/auth.middleware")


const authRouter = Router();

// register
authRouter.post("/register",authController.registerUserController)  
//  login 
authRouter.post("/login",authController.loginUserController)

// logout
authRouter.get("/logout",authController.logoutUserController)

/**
 * @route GET/api/auth/get-me
 * @description Get the current logged in user
 * @access Private
 */
 authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController) 


module.exports = authRouter;