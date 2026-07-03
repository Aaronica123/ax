import express from "express";
import session from "express-session";
import pgSession  from "connect-pg-simple";
import { Client } from "pg";
import create from "./actions/create.js";
import {configDotenv} from "dotenv";
import login from "./actions/login.js";
import logout from "./actions/logout.js";
import { vr } from "./actions/token.js";
import tk_login from "./actions/token/tk.js";
import cors from "cors";
configDotenv();
const app=express();
try{
const cr={
    methods:["GET","POST","PUT","DELETE"],
    cridentials:true,
    origin:"http://localhost:5173",
    allowedHeaders:["Authorization","Content-type"]
}
app.use(cors(cr));
const cl=new Client({
    database:"axios",
    password:String(process.env.password),
    user:"postgres",
    host:"localhost",
    port:5432
})
await cl.connect();
// await cl.query("create table if not exists sessions ();");
const pd=pgSession(session);
const config={
    secret:"Aaronica",
    saveUninitialized:false,
    resave:false,
    store: new pd({
        pruneSessionInterval:60,
        tableName:"sessions",
        pool:cl,
        createTableIfMissing:true,
    }),
    
}

app.use(session(config));
app.use(express.json());
app.post("/create",create);
app.post("/login",login);
app.post("/logout",logout);
app.get("/vr",vr);
app.post("/tk_login",tk_login);
}
catch(error){
    console.log(error.message);
}
export default app;