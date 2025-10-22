const express=require("express")
const app=express()

app.use(("/api"),(req,res,next)=>{
    let {token}=req.query
    if(token==="giveaccess"){
        next()
    }
    res.send("access denied")
})

app.get("/api",(req,res)=>{
    res.send("data")
})

app.listen(3000,()=>{
    console.log("listening")
})