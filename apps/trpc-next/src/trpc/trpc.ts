import { prisma } from "@repo/db";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET)



export const createTRPCContext = async(opts : {headers : Headers})=>{
    const cookieHeaders = opts.headers.get("cookie") ?? ""

    
    const token = cookieHeaders.split(";").map((c)=>c.trim()).find((c)=>c.startsWith("session="))
        ?.split("=").slice(1).join("=")

    let userId : string | null = null

    
    if(token){
        try{
            const { payload } = await jwtVerify(token, secret)
            userId = payload.sub ?? null
        }
        catch(e){
            console.log("error in create trpc context", e)
        }
    }
    return {userId, prisma}
}