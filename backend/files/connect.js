import {Client} from "pg";
import {configDotenv} from "dotenv";
configDotenv();
const cn=new Client({
    database:"axios",
    user:"postgres",
    port:5432,
    host:"localhost",
    password:process.env.password
});
var c=null;
async function connect(){
    try{
        if(!c){
            c=await cn.connect();
        }
        await cn.query("create table if not exists register(reg_id int primary key, reg_name varch(30));")
        console.log("created table and connected");
        await cn.end();
        c=null;
    }
    catch(error){
        console.log(error.message);
    }
}
export default connect;