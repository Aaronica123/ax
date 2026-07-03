import axios from "axios";
const lc=localStorage.getItem("token");
if(!lc){
    localStorage.setItem("token",null);
}
const connect=axios.create({
    baseURL:"http://localhost:3001",
    timeout:1000,
    headers:{
        "Content-Type":"application/json",
        "Authorization":`${lc}`
    },
    
});
connect.interceptors.request.use(
    (j)=>{
        const v=localStorage.getItem("token");
        console.log("v is "+ v)
        if(v){
            j.headers.Authorization=`${v}`
        }
        return j;
        
    },(err)=>{console.log(err);}
)
// connect.interceptors.response.use(
// (success)=>{
//     console.log("success is "+ success.data);
// }
// )
export default connect;