const express = require("express");

const empRouter = express.Router();
let employees = [
  {
    id: 1,
    name: "user1",
    age: 20,
  },
  {
    id: 2,
    name: "user2",
    age: 22,
  },
];

empRouter.get("/getall", (req, res) => {
  res.json({
    message: "this response came from server",
    data: employees,
  });
});

// empRouter.get("/getById/:id", (req, res) => {
//   const { id } = req.params;

//   const emp = employees.find((emp) => {
//     if (emp.id == id) {
//       return emp;
//     }
//   });
//   if (emp) {
//     res.json({
//       message: "employees fetched successfully",
//       data: emp,
//     });
//   } else {
//     res.json({
//       message: "something error happend not fetched ",
//       data: {},
//     });
//   }
// });

empRouter.get("/getById", (req, res) => {
  const { id } = req.query;

  const emp = employees.find((emp) => {
    if (emp.id == id) {
      return emp;
    }
  });
  if (emp) {
    res.json({
      message: "employees fetched successfully",
      data: emp,
    });
  } else {
    res.json({
      message: "something error happend not fetched ",
      data: {},
    });
  }
});

empRouter.post("/create", (req, res) => {
  const { name, age } = req.body;
  const id = employees.length + 1;
  const newData = [...employees, { id: id, name: name, age: age }];
  if (newData.length > 0) {
    res.json({
      message: "employee created successfully",
      data: newData,
    });
  } else {
    res.json({
      message: "employee not created successfully",
      data: [],
    });
  }
});

empRouter.put("/update/:id", (req, res) => {
  const { id } = req.params;

  const { name, age } = req.body;

  const newData = employees.map((emp) => {
    if (emp.id == id) {
      return { ...emp, name: name, age: age };
    } else {
      return emp;
    }
  });
  res.json({
    message: "employee upadted successfully",
    data: newData,
  });
});

empRouter.delete("/delete/:id", (req, res) => {
  const { id } = req.params;

  const newData = employees.filter((emp) => {
    if (emp.id != id) {
      return emp;
    }
  });
  res.json({
    message: "employee deleted successfully",
    data: newData,
  });
});

module.exports = { empRouter };
