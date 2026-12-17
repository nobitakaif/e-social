import { createTRPCClient } from "@trpc/client"
import { z } from "zod"
import { baseProcedure, createTRPCRouter } from "../init"

export const appRouter = createTRPCRouter({
    health : baseProcedure.output(z.object({
        msg : z.string()
    })).query(()=>{
        return {
            msg : "up and running "
        }
    })
})

export type AppRouter = typeof appRouter