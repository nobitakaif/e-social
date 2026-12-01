import { NextRequest } from "next/server"

const FB_GRAPH_URL = process.env.FACEBOOK_GRAPH_URL

export async function GET(req : NextRequest){
    const code = req.nextUrl.searchParams.get("code")
    if(!code) return new Response("No code received ", {
        status : 400
    })

    console.log("client_id -> ", process.env.META_CLIENT_ID)
    console.log("client_secret -> ",process.env.META_CLIENT_SECRET!)
    console.log("app url -> ",process.env.APP_URL )

    const paramsUrl = new URLSearchParams({
        client_id : process.env.META_CLIENT_ID!,
        clint_secret : process.env.META_CLIENT_SECRET!,
        redirect_uri: `${process.env.APP_URL}/api/auth/instagram/callback`,
        code
    }) 
    
    const tokenRes = await fetch(`${FB_GRAPH_URL}/oauth/access_token?` +  paramsUrl)
    
    const tokenData = await tokenRes.json()

    console.log("Token response -> ",tokenData)
    const accRes = await fetch(
        `${FB_GRAPH_URL}/me/assigned_instagram_accounts?fields=id,username&access_token=${tokenData.access_token}`
    )
    const accounts = await accRes.json()
    
    console.log("Accounts, -> ", accounts)

    return new Response("Done, check your terminal")
}

