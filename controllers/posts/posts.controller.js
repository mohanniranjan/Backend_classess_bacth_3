const { posts, comments } = require("../../models/posts/posts.model");

const createPosts=async (req,res) => {
  const { postname, comment } = req.body;
  const c = await comments.create({ comment: comment });
  const p = await posts.create({ postname: postname });

  p.comments.push(c._id);
  p.save();

  c.post = p._id;
  c.save();
  if (c && p) {
    res.json({
      message: "post created successfully",
      post: p,
      comments: c,
    });
  }
};


module.exports={createPosts}