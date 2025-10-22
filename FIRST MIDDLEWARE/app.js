const express=require("express")
const app=express()

app.use((req,res)=>{
    let {query}=req.query
    console.log(query)
    console.log("middleware")
    res.send("finished")
})

app.get("/",(req,res)=>{
    res.send("root")
})

app.get("/random",(req,res)=>{
    res.send("random")
})

app.listen(3000,()=>{
    console.log("listening")
})