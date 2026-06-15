const express =require("express");
const userCreatedata=require("./user.controller.js");
const createUseValidator=require("./validators/createUser.validator.js");
const {StatusCodes}=require("http-status-codes");
const { validationResult } = require("express-validator");

const userRouter=express.Router();

/**
 * @swagger
 * /user/create:
 *   post:
 *     summary: Create a new user
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: Shape of task response
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         description: Not Authorized error
 *         content:
 *           application/json:
 *             example:
 *               error:
 *                 message: "You are not Authorized to perform this request"
 *       403:
 *         description: Forbidden
 *         content:
 *           application/json:
 *             example:
 *               error:
 *                 message: "Your token is either expired or invalid."
 */

userRouter.post("/create",createUseValidator,(req,res)=>
    {
        const result=validationResult(req);
        
        if (result.isEmpty()){
            return userCreatedata.userCreate(req,res);
        }else{
            res.status(StatusCodes.BAD_REQUEST).json(result.array());
        }
    }
);

module.exports=userRouter;