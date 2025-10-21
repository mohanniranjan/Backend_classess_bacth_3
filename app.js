const express = require("express");
const { empRouter } = require("./routes/empRoutes/emp.route");
const dotenv = require("dotenv");
const dbConnection = require("./configuration/db.config");
const bodyParser = require("body-parser");
const userRouter = require("./routes/users/user.routes");
const postRouter = require("./routes/posts/posts.routes");
const path = require("path");

const cookieParser = require("cookie-parser");
const cors = require("cors");
const registerRouter = require("./routes/register/register.route");

dotenv.config();

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());

const connection = async () => {
  try {
    await dbConnection();
    console.log("database synched successfully");
  } catch (error) {
    console.log("datavbase not synched");
  }
};
connection();
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/v1/employees", empRouter);
app.use("/v1/users", userRouter);
app.use("/v1/posts", postRouter);
app.use("/v1", registerRouter);

app.listen(4500, () => {
  console.log(`server is running on http://localhost:${4500}`);
});
