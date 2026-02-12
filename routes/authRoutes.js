const router = require("express").Router();
const { register, login } = require("../controllers/authController");


router.post("/register", register);
router.post("/login", login);


module.exports = router;

const User = require("../models/User");

// TEMP ROUTE - delete all users
router.delete("/clear", async (req, res) => {
  await User.deleteMany({});
  res.json({ message: "All users deleted" });
});
