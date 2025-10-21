const express=require("express")
const Register = require("../../controllers/register/register.controller")
const upload = require("../../configuration/multer.config")


const registerRouter=express.Router()


registerRouter.post("/register",upload.single("image"),Register)

module.exports=registerRouter