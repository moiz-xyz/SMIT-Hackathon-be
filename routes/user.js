import express from "express";
import { signupSchema } from "../Valiadors/joi.js"; // make sure this path is correct
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import passport from "passport";
import User from "../modal/UserSchema.js";

const router = express.Router();

// ====================== Signup ======================
router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(409).send({
        status: 409,
        message: "User already exists",
      });
    }

    await signupSchema.validateAsync(req.body);
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      role: "user",
      password: hashedPassword,
    });

    const token = jwt.sign(
      { _id: newUser._id, _email: newUser.email },
      process.env.SECRET_KEY
    );

    return res.status(201).send({
      status: 201,
      message: "User created successfully",
      data: newUser,
      token,
    });
  } catch (error) {
    return res.status(500).send({
      status: 500,
      message: error.message || "Internal server error",
    });
  }
});

// ====================== Login ======================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!(email && password)) {
      return res
        .status(409)
        .send({ status: 409, message: "Email and Password required" });
    }

    const existingUser = await User.findOne({ email }).lean();
    if (!existingUser) {
      return res.status(402).send({ status: 402, message: "User not found!" });
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res
        .status(402)
        .send({ status: 402, message: "Incorrect password!" });
    }

    const token = jwt.sign(
      { _id: existingUser._id, _email: existingUser.email },
      process.env.SECRET_KEY
    );

    delete existingUser.password;

    return res.status(200).send({
      status: 200,
      message: "User logged in successfully!",
      data: existingUser,
      token,
    });
  } catch (error) {
    return res.status(500).send({ status: 500, message: error.message });
  }
});

// ====================== Google Auth ======================
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    prompt: "select_account",
  })
);

router.get("/google/callback", (req, res, next) => {
  passport.authenticate("google", async (err, user, info) => {
    if (err || !user) {
      return res.status(401).json({ message: "Google authentication failed" });
    }

    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
        role: "user",
      },
      process.env.SECRET_KEY
    );

    const frontendURL = process.env.FRONTEND_URL;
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

router.get("/google-user", (req, res) => {
  res.send(req.user);
});

router.get("/logout-google-user", (req, res) => {
  req.logout(() => {
    res.send("Logged out");
  });
});

// ====================== Forgot Password ======================
// ⚠️ Make sure otpGenerate, hashValue, compareHash, transporter are defined/imported
router.post("/generateOtp", async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.json({ message: "No user found with that email" });
  }

  const otp = otpGenerate();

  user.resetOtpHash = await hashValue(otp);
  user.resetOtpExpiry = Date.now() + 10 * 60 * 1000; // 10 minutes
  user.resetVerified = false;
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

router.post("/verify-reset-code", async (req, res) => {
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

router.put("/reset-password", async (req, res) => {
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

  user.password = await hashValue(newPassword);
  user.resetOtpHash = undefined;
  user.resetOtpExpiry = undefined;
  user.resetVerified = false;
  await user.save();

  res.json({ message: "Password updated successfully." });
});

export default router;
