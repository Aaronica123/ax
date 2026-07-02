import session from "../models/session.js";

function login(req,res){
    try{
        const cl=new session();
         cl.check_session(req,res);
        console.log(req.session.user);
    }
    catch(error){
        console.log(error.message);
    }
}
export default login;