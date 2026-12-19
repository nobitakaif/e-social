"use client"
import { useMutation } from "@tanstack/react-query";
import { Button } from "../ui/button";
import { useTRPC } from "@/src/trpc/client";
import { useRouter } from "next/navigation";

export function LogoutWithGoogle(){
    const trpc = useTRPC()
    const router = useRouter()
    const logout = useMutation(trpc.user.logoutWithGoogle.mutationOptions({
        onSuccess(){
            router.push("/auth")
        }
    }))
    
    return <Button onClick={()=>{
        logout.mutate()
    }}>
        Logout
    </Button>
}