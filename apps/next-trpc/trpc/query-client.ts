import { defaultShouldDehydrateQuery, QueryClient } from "@tanstack/react-query"
import { error } from "console"
import superjson from "superjson"

export function makeQueryClient() {
    return new QueryClient({
        defaultOptions : {
            // queries : {
            //     // staleTime : 30*1000,
            // },
            dehydrate : {
                shouldDehydrateQuery : (query )=> defaultShouldDehydrateQuery(query)|| query.state.status === "pending",
                shouldRedactErrors : (error)=>{
                    return false
                },
            },
            hydrate : {
                deserializeData : superjson.deserialize
            }
        }
    })
}
