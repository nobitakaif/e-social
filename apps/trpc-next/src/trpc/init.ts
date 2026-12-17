import { initTRPC } from "@trpc/server"
import { prisma } from "@repo/db"

export const createTRPCContext = async (opts:{headers : Headers})=>{
    return {
        userId : "",
        prisma
    };
}

const t = initTRPC.context<Awaited<ReturnType<typeof createTRPCContext>>>()
    .create({
        /**
         * @see https://trpc.io/docs/server/data-transformers
         */
        // transformer: superjson,
    });

// Base router and procedure helpers
export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const baseProcedure = t.procedure

