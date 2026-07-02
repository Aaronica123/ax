import app from "./app.js";
import connect from "./connect.js";

async function start(){
    try{
        app.listen(3001);
        console.log("listening");
        await connect();
    }
    catch(error){
        console.log(error.message);
    }
}

start();