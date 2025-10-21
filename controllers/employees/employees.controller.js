const employees = require("../../models/employees/employee.model");
const bcrypt = require("bcrypt");
const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());
const getById = async (req, res) => {
  const { id } = req.params;
  //   const emp = await employees.findOne({_id:id});
  const emp = await employees.findById(id);
  console.log(emp);
  if (emp) {
    res.json({
      message: "employee fetched successfully",
      data: emp,
    });
  } else {
    res.json({
      message: "employee not fetched successfully",
      data: {},
    });
  }
};

const empGetAll = async (req, res) => {
  const emp = await employees.find({});
  if (emp.length > 0) {
    res.json({
      message: "employees fetched successfully",
      data: emp,
    });
  }
};

const empCreate = async (req, res) => {
  //   const { name, age, email, password } = req.body;
  //   const emp = await employees.create({
  //     name: name,
  //     age: age,
  //     email: email,
  //     password: password,
  //   });

  const data = req.body;

  const emp = await employees.insertMany(data);

  if (emp) {
    res.json({
      message: "employee created successfully",
      data: emp,
    });
  } else {
    res.json({
      message: "employee not created successfully",
      data: {},
    });
  }
};

const empUpdate = async (req, res) => {
  const { empname } = req.params;
  const { age } = req.body;
  console.log(age, " ", empname);

  const emp = await employees.findOneAndUpdate(
    { name: empname },
    { $set: { age: age } },
    { new: true }
  );
  if (emp) {
    res.json({
      message: "employee upadted successfully",
      data: emp,
    });
  } else {
    res.json({
      message: "employee not updfated successfully",
      data: {},
    });
  }
};

const empDelete = async (req, res) => {
  const { name } = req.params;
  // const emp=await employees.deleteOne({name:name})
  const emp = await employees.findOneAndDelete({ name: name });
  if (emp) {
    res.json({
      message: "employee deleted successfully",
      data: emp,
    });
  }
};

const empRegister = async (req, res) => {
  const { name, age, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const emp = await employees.create({
    name: name,
    age: age,
    email: email,
    password: hashedPassword,
  });

  if (emp) {
    res.json({
      message: "employee created successfully",
      data: emp,
    });
  } else {
    res.json({
      message: "employee not created successfully",
      data: {},
    });
  }
};

// const Login = async (req, res) => {
//   const { email, password } = req.body;
//   const emp = await employees.findOne({ email: email });
//   const isPasswordMatch = await bcrypt.compare(password, emp.password);

//   if (emp && isPasswordMatch) {
//     res.cookie(
//       "employee",
//       {
//         name: emp.name,
//         age: emp.age,
//         email: emp.email,
//         password: emp.password,
//       },
//       {
//         maxAge: 2 * 24 * 60 * 60 * 1000,
//         httpOnly: true,
//         secure: false,
//       }
//     );
//     res.json({
//       message: "login successfully",
//       data: emp,
//     });
//   }
// };

const empLogin = async (req, res) => {
  const { email, password } = req.body;
  const emp = await employees.findOne({ email: email });
  const isPasswordMatch = await bcrypt.compare(password, emp.password);
  console.log(emp, isPasswordMatch);
  if (emp && isPasswordMatch) {
    const token = await jwt.sign(
      { name: emp.name, age: emp.age, email: emp.email },
      process.env.SCRET_KEY,
      {
        expiresIn: "10m",
      }
    );
    console.log("token", token);
    res.json({
      message: "login successfully",
      data: emp,
      token: token,
    });
  } else {
    res.json({
      message: "please checkout your credentials",
    });
  }
};

const dashboard = async (req, res) => {
  const empData = req.emp;
  const role = "admin";
  if (role == "admin") {
    res.json({
      message: "this is dashboard",
      employee: empData,
    });
  } else {
    res.json({
      message: "this dashboard for admin only",
    });
  }
};

module.exports = {
  empCreate,
  empGetAll,
  getById,
  empUpdate,
  empDelete,
  empRegister,
  empLogin,
  dashboard,
};
