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
    instagramConnect: baseProduces
    .input(z.object({ code: z.string() }))
    .output(z.object({ username: z.string() }))
    .mutation(async ({ input }) => {
        const redirectUri = `${process.env.APP_URL}/instagram/callback`
        console.log("redirect_uri sent ->", redirectUri)

        const params = new URLSearchParams({
        client_id: process.env.META_CLIENT_ID!,
        client_secret: process.env.META_CLIENT_SECRET!,
        redirect_uri: redirectUri,
        code: input.code,
        })

        const token = await fetch(
        `${process.env.FACEBOOK_GRAPH_URL}/oauth/access_token?${params}`
        )
        const tokenData = await token.json()
        console.log("Token Data : ", {
        ...tokenData,
        access_token: tokenData.access_token ? "xxx" : undefined,
        })
        if (!tokenData.access_token) {
        throw new Error("Token exchange failed : " + JSON.stringify(tokenData))
        }

        const accRes = await fetch(
        `${process.env.FACEBOOK_GRAPH_URL}/me/assigned_instagram_accounts?fields=id,username&access_token=${tokenData.access_token}`
        )
        const accounts = await accRes.json()
        console.log("ACCOUNTS : ", accounts)

        const ig = accounts.data?.[0]
        if (!ig) throw new Error("No Instagram account found : " + JSON.stringify(accounts))

        return { username: ig.username as string }
    }),
})

export type AppRouter = typeof appRouter 
