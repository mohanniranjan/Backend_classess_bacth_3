
const express = require("express");
const { createUser, getAll } = require("../../controllers/users/users.controller");

const userRouter=express.Router()

userRouter.post("/create",createUser)
userRouter.get("/getAll",getAll)


module.exports=userRouter