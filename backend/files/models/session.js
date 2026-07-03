class session{
    async check_session(req,res){
        try{
            if(req.session.user){
                console.log(req.sessionID);
                return res.status(200).json({"message":"user is in session"});
            }
            else{
                const{reg_id,reg_name}=req.body;
                req.session.user={
                    "reg_id":reg_id,
                    "reg_name":reg_name
                }
            await new Promise((resolve,reject)=>{
                req.session.save((error)=>{
                if(error){
                    reject();
                    console.log(error)
                }
                else {
                    resolve();
                }
                });
            }).then(()=>{
                console.log("created user session"); 
            return res.status(201).json({"message":"Session created"})})
            .catch((error)=>{console.log(error);
                return res.status(500).json({"message":"failed to fetch"});
            })
            
        }
    }
        
        catch(error){
            console.log(error.message);
        }
    }
    async clear_session(req,res){
        
        try{
            if(req.session.user){
                // const del=new Client({
                //     database:"axios",
                //     user:"postgres",
                //     host:"localhost",
                //     port:5432,
                //     password:process.env.password
                // })
                // console.log(req.sessionID);
                // await del.connect();
                
               new Promise((resolve,reject)=>{
                req.session.destroy((error)=>{
                    if(error){
                        reject();
                    }
                    else{
                        resolve();
                    }
                })
               }).then(()=>{console.log("deleted") ;
                return res.status(201).json({"message":"session deleted"})
               }).catch((error)=>{console.log(error);
                return res.status(500).json({"message":"Failed to delete"})
               })
                // return res.status(200).json({"message":"User logged out success"})
            }
            else{
                return res.status(200).json({"message":"Already logged out"});
            }
        }catch(error){
            console.log(error.message);
        }

    }
   
}
export default session;