import app from "./app/app.js"
import connetDB from "./config/db.js"
import "./config/redis.js"

await connetDB()

app.listen(3000,()=>{
    console.log("server is running on port 3000")
})