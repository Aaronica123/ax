import { configDotenv } from "dotenv";
import jwt from "jsonwebtoken";
configDotenv();
class token{
    create_token(req,res){
     try{
        const {reg_id,reg_name}=req.body;
        
        const tk=jwt.sign({reg_id,reg_name},process.env.password,{expiresIn:"60s"});
        console.log("returned");
        return res.json({tk});


     }  
     catch(error){
        console.log(error.message);
     } 
    }
    check_token(req,res){
        try{
        
        
        
        //  console.log(req.headers.authorization);
         const tk=req.headers.authorization;
        //  console.log("is "+tk);
        // console.log(tk.length);
         const tk1 = tk?.split(" ")[1];
        //  console.log("tk1 is "+ tk1);
        //   console.log("token is "+tk);
        if(tk.length<20){
            console.log("creating new token");
            this.create_token(req,res);
        }
        else {
            console.log("token is found");
            
            if(jwt.verify(tk,"Aaronica")){
                console.log("token is active");
                return res.json({tk});
            }           
        }
        }catch(error){
            if(error.message=="jwt expired"){
                console.log("token has expired");
                return res.json({"tk":null});
            }
            console.log("message is "+error.message);
            console.log(error);
        }
    }
}
export default token;