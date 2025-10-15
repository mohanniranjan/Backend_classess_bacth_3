const { users, address } = require("../../models/users/users.model");

const createUser = async (req, res) => {
  const { name, city, state, country } = req.body;
  const a = await address.create({
    city: city,
    state: state,
    country: country,
  });

  const user = await users.create({ name: name, address: a._id });

  if (a && user) {
    res.json({
      message: "user created successfully",
      address: a,
      user: user,
    });
  }
};

const getAll = async (req, res) => {
  const user = await users.find({}).populate("address");
  if (user.length > 0) {
    res.json({
      message: "user fetched successfully",
      data: user,
    });
  } else {
    res.json({
      message: "users not fetched ",
      data: [],
    });
  }
};

module.exports = { createUser, getAll };
