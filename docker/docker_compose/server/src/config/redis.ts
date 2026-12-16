import {Redis} from "ioredis"
import ENV from "./env.js"

const redis = new Redis(ENV.REDIS_URL)
redis.once("connect",()=>{
    console.log("connected to redis successfully")
})

redis.on("connecting",()=>{
    console.log("connectiog to redis...")
})

redis.on("error",(error)=>{
    console.log("Redis error:",error)
})

export default redis
