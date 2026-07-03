import app from "./app.js";
import connect from "./connect.js";
import tk from "./actions/token.js";
import jwt from "jsonwebtoken";
import { configDotenv } from "dotenv";
configDotenv();
async function start(){
    try{
        app.listen(3001);
        // const ct=tk();
        // if(jwt.verify(ct,process.env.password)){
        //     console.log("verified")
        // }
        // else{
        //     console.log("unverfied");
        // }
        console.log("listening");
        await connect();
    }
    catch(error){
        console.log(error.message);
    }
}

start();