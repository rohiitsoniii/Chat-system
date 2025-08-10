import {SignUp, login, getUsers} from "../controller/user.controller.js";
import express from "express";
import verifyJwt from "../middleware/verifyJwt.js";
const router = express.Router();
router.post("/signup", SignUp);
router.post("/login", login);
router.get("/users", verifyJwt, getUsers);
export default router;