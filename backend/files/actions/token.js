import jwt from "jsonwebtoken";
import { configDotenv } from "dotenv";
configDotenv();
const value={
    "user_id":100
};
const enc=process.env.password;
var tk1=null;
function tk(){


const token=jwt.sign(value,enc,{expiresIn:"60s"});
tk1=token;
console.log("token is "+ token);
return token;
}

export function vr(){
    if(jwt.verify(tk1,process.env.password)){
        console.log("verified");
    }
    else{
        console.log("unverified");
    }
}
export default tk;
