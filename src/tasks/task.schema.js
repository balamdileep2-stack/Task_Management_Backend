const {Schema,model}=require("mongoose");

const taskSchema =new Schema({
    title:{
        type:String,
        required:[true,"Title is required"],
        trim:true,
        maxLength:[100,"Title cannot be more than 100 characters"],
    },
    description:{
        type:String,
        required:[true,"description is required"],
        trime:true,
        maxLength:[500,"description cannot be more than 500 characters"],
    },
    status:{
        type:String,
        required:[true,"task status is required"],
        enum:["todo","inProgress","completed"],
        default:"todo",
    },
    priority:{
        type:String,
        required:[true,"task priority is required"],
        enum:["low","normal","high"],
        default:"low",
    },
    dueDate:{
        type:Date,
        required:[true,"task dueDate is required"],
    },
    user:{type:Schema.Types.ObjectId, ref:"User",required:true},
   
},
{timestamps:true,versionKey:false}
);

const Task=model("Task",taskSchema);
module.exports=Task;


/**
 @swagger
 * components:
 *   schemas:
 *     Task:
 *       type: object
 *       required:
 *         - title
 *         - description
 *         - status
 *         - priority
 *         - dueDate
 *         - user
 *       properties:
 *         title:
 *           type: string
 *           description: The title of the task
 *           maxLength: 100
 *         description:
 *           type: string
 *           description: The description of the task
 *           maxLength: 500
 *         status:
 *           type: string
 *           description: The status of the task
 *           enum: ["todo", "inProgress", "completed"]
 *         priority:
 *           type: string
 *           description: The priority of the task
 *           enum: ["low", "normal", "high"]
 *         dueDate:
 *           type: string
 *           format: ISO8601 Date String
 *           description: The due date of the task
 *       example:
 *         title: Create a new video
 *         description: A video about fullstack web development
 *         status: todo
 *         priority: normal
 *         dueDate: 2025-01-01T12:00:00Z
 * */

 /**
 * @swagger
 * components:
 *   schemas:
 *     TaskUpdate:
 *       type: object
 *       required:
 *         - _id
 *       properties:
 *         _id:
 *           type: string
 *           description: The MongoDB ObjectId of the task
 *           format: objectId
 *         title:
 *           type: string
 *           description: The title of the task
 *           maxLength: 100
 *         description:
 *           type: string
 *           description: The description of the task
 *           maxLength: 500
 *         status:
 *           type: string
 *           description: The status of the task
 *           enum: ["todo", "inProgress", "completed"]
 *         priority:
 *           type: string
 *           description: The priority of the task
 *           enum: ["low", "normal", "high"]
 *         dueDate:
 *           type: string
 *           format: date-time
 *           description: The due date of the task
 *       example:
 *         _id: 67012c647e532728101aaee0
 *         title: Create a new video
 *         description: A video about fullstack web development
 *         status: todo
 *         priority: normal
 *         dueDate: 2025-01-01T12:00:00Z
 */

 /**
 * @swagger
 * components:
 *   schemas:
 *     TaskDelete:
 *       type: object
 *       required:
 *         - _id
 *       properties:
 *         _id:
 *           type: string
 *           description: The MongoDB ObjectId of the task
 *           format: objectId
 *       example:
 *         _id: 67012c647e532728101aaee0
 */