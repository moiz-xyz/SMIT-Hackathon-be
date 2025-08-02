import { model, Schema } from "mongoose"

const GoogleSchema = new Schema({
  googleId: String,
  name: String,
  email: String,
  photo: String
});

const GoogleUser = model("GoogleUser", GoogleSchema);
export default GoogleUser;