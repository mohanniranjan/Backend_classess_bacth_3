const express = require("express");
const {
  empCreate,
  empGetAll,
  getById,
  empUpdate,
  empDelete,
  Register,
  Login,
  dashboard,
} = require("../../controllers/employees/employees.controller");
const authMiddleware = require("../../utils/auth.middleware");

const empRouter = express.Router();

empRouter.post("/create", empCreate);
empRouter.get("/getAll", empGetAll);
empRouter.get("/getById/:id", getById);
empRouter.put("/update/:empname", empUpdate);
empRouter.delete("/delete/:name", empDelete);
empRouter.post("/register", Register);
empRouter.post("/login", Login);
empRouter.get("/dashboard", authMiddleware, dashboard);

module.exports = { empRouter };
