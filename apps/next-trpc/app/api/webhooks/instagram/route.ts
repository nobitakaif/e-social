import crypto from "crypto"
// import { NextRouter } from "next/router"
import { NextRequest } from "next/server"

export async function GET(req:NextRequest){
    const params = req.nextUrl.searchParams
    const mode = params.get("hub.mode")
    const token = params.get("hub.verify_token")
    const challenge = params.get("hub.challenge") 

    if(mode === "subscribe" && token=== process.env.VERIFY_TOKEN){
        return new Response(challenge, {
            status : 200
        })
    }
    return new Response("Forbidden", {
        status : 403
    })
}

