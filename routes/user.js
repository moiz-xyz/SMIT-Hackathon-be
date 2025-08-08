import express from "express"
import { signupSchema } from "../../Valiadors/joi.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import passport from "passport"
import User from "../modal/UserSchema.js";


const router = express.Router()

// create normal user
router.post("/signup", async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const userexists = await User.findOne({ email });
        if (userexists) {
            return res.status(409).send({
                status: 409,
                message: "User already exists",
            });
        }

        await signupSchema.validateAsync(req.body);
        const password_in_Hash = await bcrypt.hash(password, 10);

        const createUser = await User.create({
            name,
            email,
            role : "user",
            password: password_in_Hash,
        });

        const token = jwt.sign({
            _id: createUser._id,
            _email: createUser.email,
        }, process.env.SECRET_KEY);

        return res.status(201).send({
            status: 201,
            message: "User created successfully",
            data: createUser,
            token
        });

    } catch (error) {
        return res.status(500).send({
            status: 500,
            message: error.message || "Internal server error",
        });
    }
});

// Login of user
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!(email && password)) {
            return res
                .status(409)
                .send({ status: 409, message: "Email or Password Required" });
        }

        const existedUser = await User.findOne({ email }).then((res) =>
            res.toObject()
        );
        if (!existedUser) {
            return res.status(402).send({ status: 402, message: "User Not found!" });
        }

        const comparepassword = await bcrypt.compare(
            password,
            existedUser.password
        );

        if (!comparepassword) {
            return res
                .status(402)
                .send({ status: 402, message: "Incorrect Password!" });
        }
        const token = jwt.sign({
            _id: existedUser._id,
            _email: existedUser.email,
        }, process.env.SECRET_KEY)
        delete existedUser.password

        return res.status(200).send({
            status: 200, message: "User logged in Successfully!",
            data: existedUser,
            token: token
        })
    }
    catch (error) {
        return res.status(500).send({ status: 500, message: error.message });
    }
});

// google login

router.get("/google", googleAuth = passport.authenticate("google",
    {
        scope: ["profile", "email"],
        prompt: "select_account",
    }));

router.get("/google/callback", googleCallback = (req, res, next) => {
    passport.authenticate("google", async (err, user, info) => {
        if (err || !user) {
            return res.status(401).json({ message: "Google authentication failed" });
        }

        const token = jwt.sign(
            {
                id: user._id,
                name: user.name,
                email: user.email,
                role : "user"
            }, process.env.SECRET_KEY)

        const frontendURL = process.env.FRONTEND_URL
        return res.send(`
  <script>
    const token = ${JSON.stringify(token)};
    const user = ${JSON.stringify({
            id: user._id,
            name: user.name,
            email: user.email,
            photo: user.photo,
        })};

    window.opener.postMessage(
      { token, user },
      "${frontendURL}"
    );
    window.close();
  </script>
`);

    })(req, res, next);
});

router.get("/google-user", getGoogleUser = (req, res) => {
    res.send(req.user);
});

router.get("/logout-google-user", logoutGoogleUser = (req, res) => {
    req.logout(() => {
        res.send("Logged out");
    });
});

// forgot password 
router.post("/generateOtp", generateOtp = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.json({
      message: "No user found with that email",
    });
  }

  const otp = otpGenerate();                   

  user.resetOtpHash   = await hashValue(otp);
  user.resetOtpExpiry = Date.now() + 10 * 60 * 1000; 
  user.resetVerified  = false;
  await user.save();

  await transporter.sendMail({
    from: "info@gmail.com",
    to: email,
    subject: "Your password reset code",
    text: `Your password reset code is ${otp}. It expires in 10 minutes.`,
  });

  return res.json({
    message: "If that e-mail exists, a code has been sent.",
  });
});

router.post("verify-reset-code",verifyResetCode = async (req, res) => {
  const { email, code } = req.body;

  const user = await User.findOne({ email });      
  if (
    !user ||
    !user.resetOtpHash ||
    user.resetOtpExpiry < Date.now() ||
    !(await compareHash(code, user.resetOtpHash))
  ) {
    return res.status(400).json({ error: "Invalid or expired code." });
  }

  user.resetVerified = true;
  await user.save();

  const resetToken = jwt.sign(
    { id: user._id, purpose: "password_reset" },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  res.json({ resetToken });
});

router.put("/reset-password", resetPassword = async (req, res) => {
  const { resetToken, newPassword } = req.body;

  let payload;
  try {
    payload = jwt.verify(resetToken, process.env.JWT_SECRET);
    if (payload.purpose !== "password_reset") throw new Error();
  } catch {
    return res.status(401).json({ error: "Invalid or expired reset token." });
  }

  const user = await User.findById(payload.id);    
  if (!user || !user.resetVerified) {
    return res.status(403).json({ error: "Reset not verified." });
  }

  user.password       = await hashValue(newPassword);
  user.resetOtpHash   = undefined;
  user.resetOtpExpiry = undefined;
  user.resetVerified  = false;
  await user.save();                               

  res.json({ message: "Password updated successfully." });
});


export default router