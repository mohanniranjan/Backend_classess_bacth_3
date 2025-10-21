const regitser = require("../../models/Register/register.model");
const bcrypt = require("bcrypt");

const Register = async (req, res) => {
  const file = req.file;
  const { name, age, email, password } = req.body;
  const user = await regitser.findOne({ email: email });
  if (user) {
    res.json({
      message: "already  user existed",
    });
  } else {
    const hashedPassword = await bcrypt.hash(password, 10);
    const emp = await regitser.create({
      name: name,
      age: age,
      email: email,
      password: hashedPassword,
      image: file.filename,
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
  }
};

module.exports = Register;
