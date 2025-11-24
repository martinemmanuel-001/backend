import express from "express";
import { register, login} from "../controller/membercontroller.js";

const router = express.Router();

router.post("/create-account", register);
router.post("/login",login)

export default router;