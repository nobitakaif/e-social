import { appRouter } from "@/src/trpc/routers/_app"
import { createTRPCContext } from "@/src/trpc/trpc"
import { fetchRequestHandler } from "@trpc/server/adapters/fetch"


const handler = (req : Request)=>{
    return fetchRequestHandler({
        endpoint : "/api/trpc",
        req,
        router : appRouter,
        createContext : () => createTRPCContext({headers : req.headers})
    })
}

export { handler as GET, handler as POST}