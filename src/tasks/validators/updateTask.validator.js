const {body} =require("express-validator");

const updateTaskProvider=[
    body("_id","Valid document id is required").notEmpty().isMongoId(),
    body("title","Title must be a string").optional().isString().trim(),
    body("title","The length cannot be more than 100 chars").isLength({max:100}),
    body("dueDate","The dueDate should not be empty and it should be in ISO8601").optional().isISO8601(),
    body("description","The description should be empty and needs to an string").optional().isString().trim(),
    body("description","The description length should not over the 500 chars").optional().isLength({max:500}),
    body("priority").isIn(["low","normal","high"]).optional(),
    body("status").isIn(["todo","inProgress","completed"]).optional(),
];

module.exports = updateTaskProvider;