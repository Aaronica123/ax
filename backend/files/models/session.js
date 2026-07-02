class session{
    async check_session(req,res){
        try{
            if(req.session.user){
                return res.status(200).json({"message":"user is in session"});
            }
            else{
                req.session.user={
                    "user":100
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
    clear_session(req,res){
        try{
            if(req.session.user){
                req.session.user=null;
                return res.status(200).json({"message":"User logged out success"})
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