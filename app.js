const express = require("express");
const { empRouter } = require("./routes/empRoutes/emp.route");


const app = express();

app.use(express.json());



app.use("/v1/employees",empRouter)

app.listen(4500, () => {
  console.log(`server is running on http://localhost:${4500}`);
});
