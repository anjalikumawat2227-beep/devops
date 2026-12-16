import express from "express"
import morgan from "morgan"
import sendResponse from "../utils/response.utils.js"
import notesRouter from "../routes/note.route.js"

const app = express()
app.use(morgan("dev"))
app.use(express.json())

app.get("/api/health",(req,res)=>{
    return sendResponse(res,200,"ok")
})

app.use("/api/notes", notesRouter)
export default app
