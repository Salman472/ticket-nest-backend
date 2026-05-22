import app from "./app.js"
import { env } from "./config/env.js"

let server:any
async function bootstrap() {
    try {
        server=app.listen(env.PORT,()=>{
            console.log(`server is running on port ${env.PORT}`);
        })
    } catch (error) {
        console.log('server running error',error);
        process.exit(1)
    }
}

(()=>{
    bootstrap()
})()


// unhandle error
process.on('uncaughtException',(error)=>{
    console.log('uncaughtException detected',error);
    process.exit(1)
})