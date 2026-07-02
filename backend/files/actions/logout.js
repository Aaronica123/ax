import session from "../models/session.js";

async function logout(req,res){
    try{
        const cl=new session();
         cl.clear_session(req,res);
    }catch(error){
        console.log(error.message);
    }
}
export default logout;