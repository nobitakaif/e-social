import { Suspense } from "react";
import { caller } from "../trpc/server";
import { redirect } from "next/navigation";
import Image from "next/image";
import { LogoutWithGoogle } from "@/components/auth/logoutWithGoogle";

async function ProfileContent() {
  
  let user = null

  try{
    user = await caller.user.getProfile();
  }catch(e:any){
     console.log("ERROR CODE:", e.code, e.message);  // ← check what it actually is
    if (e.code === "UNAUTHORIZED") {
      redirect("/auth");
    }
    throw e;  // ← re-throw so it doesn't silently fall through
  } 

  console.log("avatar -> ",user?.avatar)

  return (
    <div>
      <Image src={user?.avatar!} alt="" width={64} height={64} />
      <h1>{user?.email}</h1>
      <LogoutWithGoogle/>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div>loading...</div>}>
      <ProfileContent />
    </Suspense>
  );
}   