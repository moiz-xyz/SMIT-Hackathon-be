// AUTENTCATION
import { CreateUser , Loginuser } from "./Auth/Auth.js"
import { generateOtp, resetPassword, verifyResetCode } from "./Auth/forgotpassword.js";
import { googleAuth ,  googleCallback , getGoogleUser , logoutGoogleUser } from "./Auth/GoogleAuth.js";


export {
    CreateUser,
    Loginuser,
    generateOtp,
    resetPassword,
    verifyResetCode ,
    googleAuth ,
    googleCallback ,
    getGoogleUser,
    logoutGoogleUser
    
}