const {StatusCodes}=require("http-status-codes");
const createUserprovider=require("./providers/createUserprovider.js");

async function userCreate(req,res){
    return await createUserprovider(req,res);
};

module.exports={userCreate};