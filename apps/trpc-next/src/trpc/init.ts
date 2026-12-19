import { initTRPC, TRPCError } from "@trpc/server"
import { prisma } from "@repo/db"
import { createTRPCContext } from "./trpc";


const t = initTRPC.context<Awaited<ReturnType<typeof createTRPCContext>>>()
    .create({
        /**
         * @see https://trpc.io/docs/server/data-transformers
         */
        // transformer: superjson,
    });


export const protectedProcedure = t.procedure.use(({ctx, next})=>{
    if(!ctx.userId) throw new TRPCError({code : "UNAUTHORIZED"})
    return next({
        ctx :{
            ...ctx,
            userId : ctx.userId!
        }
    })
})
    
export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const baseProcedure = t.procedure

