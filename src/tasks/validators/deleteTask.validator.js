const {body} =require("express-validator");

const deleteTaskProvider=[
    body("_id","Valid document id is required").notEmpty().isMongoId(),
];

module.exports = deleteTaskProvider;