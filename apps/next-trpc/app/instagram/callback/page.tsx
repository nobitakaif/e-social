// app/instagram/callback/page.tsx
import { Suspense } from "react"
import { headers } from "next/headers"
import { createTRPCContext, createCallerFactory } from "@/trpc/init"
import { appRouter } from "@/trpc/router/_app"

type Props = { searchParams: Promise<{ code?: string }> }

export default function CallbackPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<p>Connecting to Instagram…</p>}>
      <Connect searchParams={searchParams} />
    </Suspense>
  )
}

async function Connect({ searchParams }: Props) {
  const { code } = await searchParams
  if (!code) return <p>No code received from Instagram.</p>

  const caller = createCallerFactory(appRouter)(
    await createTRPCContext({ headers: await headers() })
  )

  try {
    const { username } = await caller.instagramConnect({ code })
    return <p>Connected as @{username}</p>
  } catch (e) {
    console.error(e)
    return <p>Connection failed. Check the terminal.</p>
  }
}