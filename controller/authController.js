const users = require("../models/userModel");
const jwt   = require("jsonwebtoken"); // ✅ FIX 1: was missing

exports.registerController = async (req, res) => {
  console.log("Inside registerController");
  const { username, email, password } = req.body;
  console.log(username, email, password);
  try {
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      res.status(409).json("User Already Exist !!! Please Login...");
    } else {
      const newUser = new users({ username, email, password });
      await newUser.save();
      res.status(200).json(newUser);
    }
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

exports.loginController = async (req, res) => {
  console.log("Inside loginController");
  const { email, password } = req.body;
  console.log(email, password);
  try {
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      if (password == existingUser.password) {
        const token = jwt.sign(
          { userMail: existingUser.email, role: existingUser.role },
          process.env.JWTSECRET
        );
        res.status(200).json({ user: existingUser, token });
      } else {
        res.status(401).json("Incorrect Email / Password");
      }
    } else {
      res.status(404).json("Account Does not Exist!!!");
    }
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

exports.googleLoginController = async (req, res) => {
  const { username, email, password, picture } = req.body;
  try {
    let existingUser = await users.findOne({ email });

    if (!existingUser) {
      // Auto-register if first time Google login
      existingUser = new users({ username, email, password });
      await existingUser.save();
    }

    const token = jwt.sign(
      { userMail: existingUser.email, role: existingUser.role },
      process.env.JWTSECRET
    );
    res.status(200).json({ user: existingUser, token });

  } catch (error) {
    res.status(500).json(error);
  }
};