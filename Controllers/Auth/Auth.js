import User from "../../modal/UserSchema.js";
import { signupSchema } from "../../Valiadors/joi.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const CreateUser = async (req, res) => {
  const { name , email, password } = req.body;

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
  password: password_in_Hash,
});

const token = jwt.sign({
  _id: createUser._id,
  _email: createUser.email,
}, process.env.SECRET_KEY);

    return res.status(201).send({
        status: 201,
        message: "User created successfully",
        data : createUser ,
        token
    });

  } catch (error) {
    return res.status(500).send({
      status: 500,
      message: error.message || "Internal server error",
    });
  }
};

// Login of user
export const Loginuser = async (req, res) => {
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
      _id : existedUser._id ,
      _email :existedUser.email ,
    } , process.env.SECRET_KEY)
    delete existedUser.password  

 return res.status(200).send({ status: 200, message: "User logged in Successfully!", 
  data: existedUser,
  token: token 
})
}
 catch (error) {
    return res.status(500).send({ status: 500, message: error.message });
  }
};
