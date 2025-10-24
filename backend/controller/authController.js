const { oauth2client } = require("../utils/googleConfig");
const jwt = require("jsonwebtoken");
const axios = require("axios");
const dotenv = require("dotenv");
dotenv.config();

const UserModel = require("../models/userModel");

const googleLogin = async (req, res) => {
  try {
    const { code } = req.query;

    
    const googleRes = await oauth2client.getToken(code);
    oauth2client.setCredentials(googleRes.tokens)

    const userRes = await axios.get(
      `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`
    );
    console.log(userRes)
    const { email, name, picture } = userRes.data;

    let user = await UserModel.findOne({ email });

    if (!user) {
      user = await UserModel.create({
        name,
        email,
        image: picture,
      });
    }

    const { _id } = user;
    const token = jwt.sign(
      { _id, email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_Timeout }
    );

    console.log("Final Response User:", user);


    return res.status(200).json({
      message: "success",
      token,
      user,
    });
  } catch (e) {
    console.error("Google Login Error:", e);
    res.status(500).json({
      message: "Internal server error",
      error: e.message,
    });
  }
};

module.exports = {
  googleLogin,
};
