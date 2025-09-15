const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");

exports.register = async (req, res) => {
  try {
    const { fullName, email, password, age, phoneNumber } = req.body;
    const existingEmail = await userModel.findOne({ email: email });
    const existPhoneNumber = await userModel.findOne({ phoneNumber: phoneNumber });
    if (existingEmail || existPhoneNumber) {
      return res.status(400).json({
        message: "This user already exists",
      });
    }

    const saltRound = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, saltRound);
    const user = new userModel({
      email,
      fullName,
      phoneNumber,
      age,
      password: hashPassword,
    });
    // await user.save()
    return res.status(201).json({
      message: "User registered successfully",
      user: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

exports.getAll = async (req, res) => {
  try {
    const users = await userModel.find();
    res.status(200).json({
      statusCode: true,
      statusText: "Success",
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      statusCode: false,
      statusText: "Internal Server Error",
      message: error.message,
    });
  }
};


exports.getOne = async (req,res) =>{
  try {
    const {id} = req.params
    if(!id){
      return res.status(400).json({
        message: `User with ${id} not found`
      })
    }
    const user = await userModel.findById(id)
     res.status(200).json({
      message: "User found",
      data: user
     })
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message
    })
  }
}
