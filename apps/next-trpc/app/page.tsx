// app/page.tsx
import { Suspense } from "react";
import { connection } from "next/server";
import { getQueryClient, HydrateClient, prefetch, trpc } from "@/trpc/server";

export default function Home() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <PrefetchedContent />
    </Suspense>
  );
}

async function PrefetchedContent() {
  await connection(); // opt into request-time rendering

  const queryClient = getQueryClient()
  const res = await queryClient.fetchQuery(trpc.health.queryOptions({text : "shit"}))
  
  return (
    <p>userId : {res.userId}</p>
  );
}