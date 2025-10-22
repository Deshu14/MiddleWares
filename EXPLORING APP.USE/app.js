const express=require("express")
const app=express()

app.use(("/random"),(req,res,next)=>{
    console.log("random")
    next()
})

app.get("/",(req,res)=>{
    res.send("root")
})

app.use((req,res)=>{
    res.send("page not found")
})

app.listen(3000,()=>{
    console.log("listening")
})