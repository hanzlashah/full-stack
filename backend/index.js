import express from "express"
import cors from "cors"
const app=express()
app.use(express.json())
app.use(cors(
    {
        origin:[
            "http://localhost:5173/",
             "http://localhost:5174/",
            "http://localhost:3000/"
        ],
        credentials:true,
        methods:["GET","POST"],
        allowedHeaders:["Content-Type","Authorization"]
    }
))

//API route 
app.get("/api/message",(req,res)=>{
    res.json({message:"Hello from chia aur code server"})
})
const PORT =4000

app.listen(PORT,'0.0.0.0',()=>console.log(`Server is running at http://localhost:${PORT}`))

// https://www.youtube.com/watch?v=vzVbqXVID-Y&t=4601s

// https://www.youtube.com/watch?v=c8Z73cVl6x4&list=PLu71SKxNbfoC4nsN2NTFEHPCyvm_CnbDq&index=2

//info@swiftappstudio.com 
