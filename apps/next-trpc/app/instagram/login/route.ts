// app/instagram/login/route.ts
import { NextResponse } from "next/server"
import { connection } from "next/server"
import crypto from "crypto"

export async function GET() {
  await connection()

  const url = new URL("https://www.facebook.com/dialog/oauth")
  url.search = new URLSearchParams({
    client_id: process.env.META_CLIENT_ID!,
    config_id: process.env.META_CONFIG_ID!,
    redirect_uri: `${process.env.APP_URL}/instagram/callback`,
    response_type: "code",
    override_default_response_type: "true",
    state: crypto.randomUUID(),
  }).toString()

  return NextResponse.redirect(url)
}