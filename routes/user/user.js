import express from "express"
import { CreateUser, generateOtp, googleAuth, googleCallback, Loginuser, resetPassword, verifyResetCode } from "../../Controllers/main.js";
import { getGoogleUser, logoutGoogleUser} from "../../Controllers/Auth/GoogleAuth.js";

const router = express.Router();

// email password routes
router.post("/signup", CreateUser)
router.post("/login", Loginuser)

// forget password
router.post("/generateOtp", generateOtp);
router.post("verify-reset-code", verifyResetCode);
router.put("/reset-password",  resetPassword);

// google login
router.get("/google", googleAuth);
router.get("/google/callback", googleCallback);
router.get("/google-user", getGoogleUser);
router.get("/logout-google-user", logoutGoogleUser);


export default router