import { initTRPC } from "@trpc/server"

export const createTRPCContext = async (opts : {headers : Headers})  =>{
    return  {
        db : null,
    }
}

const t = initTRPC.context<Awaited<ReturnType< typeof createTRPCContext>>>()
    .create({
        /**
         * @see https://trpc.io/docs/server/data-transformers
         */
        // transformer: superjson,
    })

export const createTRPCRouter = t.router
export const createCallerFactory = t.createCallerFactory
export const baseProduces = t.procedure