import z from "zod";
import { baseProcedure, createTRPCRouter, protectedProcedure } from "../../init";

import { prisma } from "@repo/db";
import { OAuth2Client } from "google-auth-library"
import { TRPCError } from "@trpc/server";
import { cookies } from "next/headers";
import { SignJWT } from "jose"

const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!

const GoogleOAuthClientId = new OAuth2Client(googleClientId)
console.log("db -> ",process.env.DATABASE_URL)
export const user = createTRPCRouter({
    signIn : baseProcedure.input(z.object({
        username : z.string(),
        password : z.string()
    })).output(z.object({
        value : z.string(),
        username : z.string(),
        password : z.string(),
    })).mutation(async (opts)=>{
        const { username, password } = opts.input
        let i = 0
        setTimeout(()=>{
            for(let k =0;k<1000; k++){
                i+=k;
            }
        }, 5000)
        return {
            value : i.toString(),
            username, 
            password
        }
    }),
    signInWithGoogle : baseProcedure.input(z.object({
        token : z.string()
    })).output(z.object({id : z.string()})).mutation(async (opts) =>{
        

        const ticket = await GoogleOAuthClientId.verifyIdToken({
            idToken : opts.input.token,
            audience : googleClientId
        })

        if(!ticket) throw new TRPCError({code : "BAD_REQUEST"})
        
        const payload = ticket.getPayload()
        if(!payload){
            throw new TRPCError({code : "PAYLOAD_TOO_LARGE"})
        }
        console.log("google payload -> ", payload)

        const secret = new TextEncoder().encode(process.env.JWT_SECRET)
        if(!secret){
            throw new TRPCError({code : "NOT_FOUND"})
        }
        
        
        const user = await prisma.orm.public.User.upsert({
            conflictOn: { email: payload.email! },
            create :{
                avatar : payload?.picture!,
                email : payload?.email!,
                name : payload?.name!,
                provider : "GOOGLE",
            }, 
            update : {
                avatar : payload?.picture!,
                name : payload?.name!,
                provider : "GOOGLE",
            }
        })
 
        const cookieStore = await cookies()
        const token = await new SignJWT({sub :user.id}).setProtectedHeader({alg : "HS256"}).setIssuedAt()
                            .setExpirationTime("24h")
                            .sign(secret)

        cookieStore.set("session", token,{
            httpOnly : true,
            secure : process.env.NODE_ENV === "production",
            sameSite : "lax",
            path : "/",
            maxAge : 60 * 60 * 24 * 7 // 7 days
        })

        return {
            id : user.id
        }
    }),
    getProfile: protectedProcedure.query(({ ctx }) => {
        return ctx.prisma.orm.public.User.where({
            id : ctx.userId
        }).first()
    }),   
    logoutWithGoogle : baseProcedure.mutation(async() =>{
        const cookieStore = await cookies()
        cookieStore.delete("session")
        return {
            success : true
        }
    })
})