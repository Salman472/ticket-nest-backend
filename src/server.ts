import app from "./app.js"
import { env } from "./config/env.js"
import { prisma } from "./lib/prisma.js";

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


// uncaught exception
process.on('uncaughtException',(error)=>{
    console.log('uncaught exception detected', error);
    if(server){
        server.close(async()=>{
            await prisma.$disconnect()
            process.exit(1)
        })
    }
    else{
        process.exit(1)
    }
})

// unhandled rejection
process.on('unhandledRejection',(error)=>{
    console.log('unhandled rejection detected', error);
    if(server){
        server.close(async()=>{
            await prisma.$disconnect()
            process.exit(1)
        })
    }
    else{
        process.exit(1)
    }
})



process.on('SIGTERM',(error)=>{
    console.log('server is shutting down', error);
    if(server){
        server.close(async()=>{
            await prisma.$disconnect()
            process.exit(0)
        })
    }
    else{
        process.exit(0)
    }
})

process.on('SIGINT',(error)=>{
    console.log('server is shutting down', error);
    if(server){
        server.close(async()=>{
            await prisma.$disconnect()
            process.exit(0)
        })
    }
    else{
        process.exit(0)
    }
})