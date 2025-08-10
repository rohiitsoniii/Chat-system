import {createMessage, massageForUser, updateSeenStatus, checkNewMessages} from "../controller/massage.controller.js";
import express from "express";
import verifyJwt from "../middleware/verifyJwt.js";
const router = express.Router();
router.post("/create",verifyJwt,  createMessage);
router.get("/:userId",verifyJwt, massageForUser);
router.put("/seen/:messageId",verifyJwt, updateSeenStatus);
router.get("/new",verifyJwt, checkNewMessages);
export default router;