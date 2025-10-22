const express=require("express")
const app=express()

app.use((req,res,next)=>{
    console.log("first middleware")
    next()
})

app.use((req,res,next)=>{
    console.log("second middleware")
    next()
})

app.use((req,res,next)=>{
    console.log("second middleware")
    return next()
    console.log("Devanshu")
})
//if we use return next() than code after next() will not be executed

app.get("/",(req,res)=>{
    res.send("root")
})

app.get("/random",(req,res)=>{
    res.send("random")
})

app.listen(3000,()=>{
    console.log("listening")
})