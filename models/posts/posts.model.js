const { default: mongoose } = require("mongoose")
const { type } = require("os")


const  commentsSchema=mongoose.Schema({
    comment:{
        type:String,
        required:true
    }
    ,post:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"posts"
    }

})

const comments=mongoose.model("comments",commentsSchema)




const postsSchema=mongoose.Schema({
    postname:{
        type:String,
        required:true
    },
    comments:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"comments"
    }]

})


const posts=mongoose.model("posts",postsSchema)

module.exports={posts,comments}