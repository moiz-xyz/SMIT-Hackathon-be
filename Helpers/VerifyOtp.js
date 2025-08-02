import bcrypt, { hash } from "bcrypt"

// gemerate opt
export const otpGenerate = ()=>{
Math.floor(100000 + Math.random() * 900000).toString();
}

// convert passsword to hash
export const hashValue = async(val)=>{
await bcrypt.hash(val,10)
}

// comapare haash password
export const compareHash = async(val , hash)=>{
await bcrypt.compare(val,hash)
}