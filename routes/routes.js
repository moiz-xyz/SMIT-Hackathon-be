import express from "express"
import UserAuth from "./user/user.js"

const router = express.Router();

router.use("/auth" , UserAuth)

export default router