const express = require("express");
const { createPosts } = require("../../controllers/posts/posts.controller");
const postRouter=express.Router()
postRouter.post("/create",createPosts)


module.exports=postRouter