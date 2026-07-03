import token from "../../models/token.js";

async function tk_login(req,res){
try{
const cl=new token();
cl.check_token(req,res);
}
catch(error){
    console.log(error.message);
}
}
export default tk_login;