import dotenv from "dotenv";
import { app } from "./app.js";
import { connectDB } from "./db/index.js";
dotenv.config();
connectDB()
.then(()=>{
    app.listen(process.env.PORT || 4000,()=>{
        console.log("server running on port " , process.env.PORT);
})
app.on("error",(error)=>{
    console.log("SERVER ERROR :",error);
}) 
 app.get("/",(req,res)=>{
        res.send("api running")
    })
})
.catch((error)=>{
    console.log("MONGODB CONNECTION FAILED :index.js " ,error);
});
