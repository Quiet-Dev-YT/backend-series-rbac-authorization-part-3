const { User } = require("../models");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

class AuthController {
  async login(req, res) {
    try {
      const { email_address, password } = req.body;

      const user = await User.findOne({ email_address });
      if (!user) {
        return res.status(400).json({ message: "User doesn't exist" });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: "Passwords do not match" });
      }

      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
        expiresIn:process.env.JWT_EXPIRY,
      });
      if (!token) {
        return res.status(400).json({ message: "Invalid Token" });
      }

      return res
        .status(200)
        .json({ message: "Logged in successfully", user, access_token: token });
    } catch (e) {
      console.log(e);
      return res
        .status(500)
        .json({ message: "Internal Server error!", error: e.message });
    }
  }

  async register(req, res) {
    try {
      const { name, email_address, password, confirm_password, role } = req.body;
      const user = await User.findOne({ email_address });

      if (user) {
        return res.status(400).json({ message: "Email already registered" });
      }

      if (password !== confirm_password) {
        return res.status(400).json({ message: "Passwords do not match" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const savedUser = await User.create({
        name,
        email_address,
        role,
        password: hashedPassword,
      });
      return res
        .status(201)
        .json({ message: "Registered Successfully", savedUser });
    } catch (e) {
      return res
        .status(500)
        .json({ message: "Internal server error!", error: e.message });
    }
  }
}

module.exports = new AuthController();
