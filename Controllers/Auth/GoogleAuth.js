  import passport from "passport"
  import jwt from "jsonwebtoken"

  export const googleAuth = passport.authenticate("google", 
    { 
      scope: ["profile", "email"] ,
       prompt: "select_account",
    });


  export const googleCallback = (req, res, next) => {
    passport.authenticate("google", async (err, user, info) => {
      if (err || !user) {
        return res.status(401).json({ message: "Google authentication failed" });
      }

      const token = jwt.sign(
        {
          id: user._id,
          name: user.name,
          email: user.email,
        },process.env.SECRET_KEY) 
    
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
  };

  export const getGoogleUser = (req, res) => {
    res.send(req.user); 
  };

  export const logoutGoogleUser = (req, res) => {
    req.logout(() => {
      res.send("Logged out"); 
    });
  };