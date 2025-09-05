const express=require("express")
const app=express()

const path=require("path")
const http=require("http")
const {server}=require("socket.io")

const server=http.createServer(app)

const io=new server(server)
app.use(express.static(path.resolve("")))

app.get("/",(req,res)=>{
    return res.sendFile("index.html")
})

server.listen(3000,()=>{
    console.log("port connected to 3000")
})
