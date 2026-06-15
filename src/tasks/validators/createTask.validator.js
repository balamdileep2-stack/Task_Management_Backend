const {body,query,param}=require("express-validator");

const createTaskValidator = [
    body("title","The title should not be empty").notEmpty(),
    body("title","The title should an String").isString(),
    body("title").isLength({max:100}),
    body("title").trim(),
    body("dueDate","The dueDate should not be empty and it should be in ISO8601").notEmpty().isISO8601(),
    body("description","The description should be empty and needs to an string").notEmpty().isString().trim(),
    body("description","The description length should not over the 500 chars").isLength({max:500}),
    body("priority").isIn(["low","normal","high"]),
    body("status").isIn(["todo","inProgress","completed"]),
];

module.exports=createTaskValidator;