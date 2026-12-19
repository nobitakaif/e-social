import { createTRPCClient } from "@trpc/client"
import { z } from "zod"
import { baseProcedure, createTRPCRouter } from "../init"
import { user } from "./routes/user"

export const appRouter = createTRPCRouter({
    health : baseProcedure.output(z.object({
        msg : z.string()
    })).query(()=>{
        
        return {
            msg : "up and running "
        }
    }),
    user : user
})

export type AppRouter = typeof appRouter