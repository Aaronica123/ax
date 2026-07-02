import {Client} from "pg";
import bcrypt from "bcrypt";
import { configDotenv } from "dotenv";
configDotenv();
var c=null;
const con=new Client({
    database:"axios",
    user:"postgres",
    host:"localhost",
    port:5432,
    password:String(process.env.password)
})

async function create(req,res){
    try{
        if(!c){
            c=await con.connect();
        }
        const {reg_id,reg_name,password}=req.body;
        if(!reg_id||!reg_name||!password){
            return res.status(400).json({"message":"Enter all fields"});
        }
        
        const encode=await bcrypt.hash(password,10)
        console.log(encode);
        await con.query(
     'INSERT INTO register VALUES ($1, $2, $3);',
    [reg_id, reg_name, encode]).then(() =>{ console.log("completed"); return res.status(201).json({"message":"Created succesfully"})})
 .catch((err) => {console.error("Error:", err.message); 
    
    if(err.code==23505){
        return res.status(403).json({"message":"Duplicate entry"});
    }
    else{
 return res.status(500).json({"message":"Failed to create"})
    }
   });
        
    }
    catch(error){
        console.log(error.message + error.code);
    }
}
export default create;