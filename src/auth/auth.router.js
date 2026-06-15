const express= require("express");
const authController=require("./auth.controller.js");
const {StatusCodes}=require("http-status-codes");
const loginValidator=require("./validators/login.validator.js");
const {validationResult}=require("express-validator");

const authRouter = express.Router();

/**
 * @swagger
 *
 * /auth/login:
 *  post:
 *    summary: User login
 *    tags: [Authentication]
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/Login'
 *    responses:
 *      200:
 *        description: User Login successful
 *        content:
 *          application/json:
 *            example:
 *              status: success
 *              statusCode: 200
 *              message: Ok
 *              data:
 *                accessToken: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2OWM2NmFjZjc0Y2QyMzA3MGVjNzI1ZTciLCJlbWFpbCI6ImpvaG5AZG9lLmNvbSIsImlhdCI6MTc3NDc2ODUzNiwiZXhwIjoxNzc0ODU0OTM2fQ.8XB-6j7IDWEc8l0ZuRpvKiswLnc554zFLtf1mNYlpPQ
 */

authRouter.post("/login",loginValidator,(req,res)=>{  
    const result = validationResult(req);

    if (result.isEmpty()){
        return authController.handleLogin(req,res);
    }else{
        res.status(StatusCodes.BAD_REQUEST).json(result.array());
    }
});

module.exports=authRouter;

/**
 * @swagger
 *
 * components:
 *  schemas:
 *   Login:
 *    type: object
 *    required:
 *      - email
 *      - password
 *    properties:
 *      email:
 *        type: string
 *        description: A valid email address
 *      password:
 *        type: string
 *        description: Must contain 8 characters and also a number, a capital letter and a special character
 *    example:
 *      email: john@doe.com
 *      password: Password123#
 *  */