const {Schema,model} = require("mongoose");

const userSchema =new Schema({
    firstName:{
        type:String,
        required:[true,"FirstName is required"],
        trim:true,
        maxLength:[100,"the name should not cross the 100 chars"],
    },
    lastName:{
        type:String,
        required:false,
        trim:true,
        maxLength:[100,"the name should not cross the 100 chars"],
    },
    email:{
        type:String,
        required:[true,"the Email is required"],
        trim:true,
        unique:true,
        lowercase:true,
        validate:{
            validator:function(email){
                return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
            },
            message:()=>`Please enter the valid email address`,
        },
    },
    password:{
        type:String,
        required:[true,"the password is required"],
    },
});

const User = model("User",userSchema);
module.exports=User;

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - firstName
 *         - email
 *         - password
 *       properties:
 *         firstName:
 *           type: string
 *           description: The first name of the user
 *           maxLength: 100
 *         lastName:
 *           type: string
 *           description: The last name of the user
 *           maxLength: 100
 *         email:
 *           type: string
 *           description: A valid email address
 *         password:
 *           type: string
 *           description: Must be atleast 8 chars and contain a number, Capital letter and a special character
 *       example:
 *         firstName: John
 *         lastName: Doe
 *         email: john@doe.com
 *         password: Password123#
 */