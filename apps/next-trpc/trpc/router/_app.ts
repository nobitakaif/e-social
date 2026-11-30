import { z } from "zod"
import { baseProduces, createTRPCRouter } from "../init"

export const appRouter = createTRPCRouter({
    health : baseProduces.input(z.object({
        text : z.string()
    })).output(z.object({
        userId : z.string()
    })).query((opts) =>{
        return {
            userId : opts.input.text
        }
    }),
    instgramWebhook  : baseProduces.input(z.object({
        
    })).query(() =>{
        console.log()
    })
})

export type AppRouter = typeof appRouter 
