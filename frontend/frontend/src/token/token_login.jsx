import React from "react";
import { useState } from "react";
import connect from "../connect.jsx";

function Token_login(){
    const[form,setform]=useState({reg_id:"",reg_name:""});
    const ch=(e)=>{
        setform({
            ...form,
            [e.target.name]:e.target.value
        })
    }
    
    const submit=async(e)=>{
        e.preventDefault();
        await connect.post("/tk_login",{"reg_id":form.reg_id,"reg_name":form.reg_name})
        .then((resp)=>{alert("token created"); 
            console.log(resp);
            const d=resp.data.tk;
            console.log("tk d is" + d);
            
            localStorage.setItem("token",d);
            console.log("storage token is "+localStorage.getItem("token"));
            
            
        })
        .catch((error)=>{console.log(error)});
        
    }
return(
    <>
    <form>
        <div>
        <label>Reg ID</label>
        <input onChange={ch} value={form.reg_id} name="reg_id" required/>
        </div>
        <div>
            <label>Reg Name</label>
            <input onChange={ch} value={form.reg_name} name="reg_name" required/>
        </div>
        <button type="submit" onClick={submit}>Submit</button>
    </form>
    </>
)
}
export default Token_login;