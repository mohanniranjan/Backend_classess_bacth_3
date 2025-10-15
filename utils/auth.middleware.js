const jwt = require("jsonwebtoken");

// const authMiddleware=async (req,res,next)=>{
//    const employeeCookie= req.cookies.employee
//    console.log(employeeCookie)
//    if(employeeCookie){
//     req.emp=employeeCookie
//     next()
//    }else{
// res.json({
//     message:"unauthorized",
//     data:{}
// })
//    }

// }

// module.exports=authMiddleware

const authMiddleware = async (req, res, next) => {
  const authToken = req.headers["authorization"];
  console.log(authToken);
  console.log(authToken.split(" ")[1]);

  const token = authToken.split(" ")[1];
  if (token) {
    const emp = await jwt.verify(token, process.env.SCRET_KEY);
    console.log("emp", emp);
    req.emp = emp;
    next();
  } else {
    res.json({
      message: "unauthorized",
      data: {},
    });
  }
};

module.exports = authMiddleware;
