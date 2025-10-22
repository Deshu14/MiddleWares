const express=require("express")
const app=express()

const checkToken=(req,res,next)=>{
    let {token}=req.query
    if(token==="giveaccess"){
        next()
    }
    throw new Error("access denied")
}

app.get("/api",checkToken,(req,res)=>{
    res.send("data")
})

app.listen(3000,()=>{
    console.log("listening")
})