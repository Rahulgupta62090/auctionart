import bcrypt from "bcryptjs";
import User from "../models/userModel.js";
import expressAsyncHandler from "express-async-handler";
import generateToken from "../helpers/generateToken.js";

export const getUser = expressAsyncHandler(async (req, res) => {
  const users = await User.find({});
  res.send(users);
});
export const getUserById = expressAsyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    res.send(user);
  } else {
    res.status(404).send({ message: "User Not Found" });
  }
});
export const putChangeUserInfoById = expressAsyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.isAdmin = Boolean(req.body.isAdmin);

    const updatedUser = await user.save();
    res.send({ message: "User Updated Successfully", user: updatedUser });
  } else {
    res.status(404).send({ message: "User Not Found" });
  }
});
export const deleteUserById = expressAsyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    if (user.email === "admin@example.com") {
      res.status(400).send({ message: "Can Not Delete Admin User" });
      return;
    }
    await User.findByIdAndDelete(req.params.id);
    res.send({ message: "User Deleted" });
  } else {
    res.status(404).send({ message: "User Not Found" });
  }
});
export const signInUser = expressAsyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (user) {
    if (bcrypt.compareSync(req.body.password, user.password)) {
      res.send({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user),
      });
      return;
    }
  }
  res.status(401).send({ message: "Invalid Email/Password" });
});
export const signUpUser = expressAsyncHandler(async (req, res) => {
  // Validate required fields
  if (!req.body.email || !req.body.password || !req.body.name) {
    return res.status(400).send({ 
      message: "Name, email, and password are required" 
    });
  }

  // Check if user already exists
  const existingUser = await User.findOne({ email: req.body.email });
  if (existingUser) {
    return res.status(400).send({ 
      message: "Email already registered. Please use a different email or try logging in." 
    });
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(req.body.email)) {
    return res.status(400).send({ 
      message: "Please enter a valid email address" 
    });
  }

  // Validate password length
  if (req.body.password.length < 6) {
    return res.status(400).send({ 
      message: "Password must be at least 6 characters long" 
    });
  }

  try {
    // Creating new user
    const newUser = new User({
      name: req.body.name,
      email: req.body.email,
      password: bcrypt.hashSync(req.body.password, 8),
      phone: req.body.phone || "",
      seller: {
        name: req.body.sellerName,
        logo: req.body.sellerLogo,
        description: req.body.sellerDescription,
      },
    });

    // Saving new user in MongoDB
    const user = await newUser.save();

    // Returns new user data to the frontend
    res.status(201).send({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      seller: user.seller,
      token: generateToken(user),
    });
  } catch (error) {
    // Handle MongoDB validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).send({ 
        message: messages.join(', ') 
      });
    }
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).send({ 
        message: "Email already registered. Please use a different email." 
      });
    }

    throw error;
  }
});
export const putChangeUserProfile = expressAsyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    if (req.body.password) {
      user.password = bcrypt.hashSync(req.body.password, 8);
    }

    const updatedUser = await user.save();
    res.send({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
      token: generateToken(updatedUser),
    });
  } else {
    res.status(404).send({ message: "User not found" });
  }
});
