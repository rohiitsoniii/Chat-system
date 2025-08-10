import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

let JWT_SECRET = process.env.JWT_SECRET || "secret";
const SignUp = async (req, res) => {
   const { name, email, mobile, password } = req.body;
   if (!name || !email || !mobile || !password) {
      return res.status(400).json({ message: "All fields are required" });
   }
   const passwordHash = await bcrypt.hash(password, 10);
   try {
      const user = await User.create({ name, email, mobile, password: passwordHash });
      return res.status(201).json({ message: "User created successfully", user });
   } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Something went wrong" });
   }
};

const login = async (req, res) => {
   const { emailormobile, password } = req.body;

   if (!emailormobile || !password) {
      return res.status(400).json({ message: "All fields are required" });
   }
   
   try {
    const user = await User.findOne({
        $or: [
            { email: emailormobile },
            { mobile: emailormobile }
        ]
    });
      if (!user) {
         return res.status(401).json({ message: "user not found" });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
         return res.status(401).json({ message: "Invalid  password" });
      }

      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
         expiresIn: "1d",
      });
    //   user.token = token;
    //   await user.save();

      return res.status(200).json({ message: "Login successful", user , token });
   } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Something went wrong" });
   }
};

const getUsers = async (req, res) => {
   try {
      const users = await User.find();
      return res.status(200).json({ users });
   } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Something went wrong" });
   }
};

export { SignUp, login, getUsers };