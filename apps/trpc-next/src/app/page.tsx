import { Suspense } from "react";
import { caller } from "../trpc/server";


async function ProfileContent() {
  
  const user = await caller.user.getProfile();

  return (
    <div>
      <img src={user?.avatar} alt="" />
      <h1>{user?.email}</h1>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProfileContent />
    </Suspense>
  );
}   