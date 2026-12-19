"use client"
import { Button } from "@/components/ui/button";
import { useTRPC } from "@/src/trpc/client";
import {GoogleOAuthProvider, GoogleLogin, type CredentialResponse} from "@react-oauth/google"
import { useMutation } from "@tanstack/react-query";

const GoogleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!
console.log("GoogleClientId", GoogleClientId)
export default function AuthPage(){
    const trpc = useTRPC()    
    const googleHandle = useMutation(trpc.user.signInWithGoogle.mutationOptions({
        onSuccess(data){
            console.log("data -->", data)
            return data.id
        }
    }))
    return <div className="h-screen w-full flex justify-center items-center">
        <div className="min-h-120 w-100 border-2 rounded-2xl border-slate-900 bg-amber-400 ">
            <GoogleOAuthProvider clientId={GoogleClientId!}>
                <GoogleLogin shape="pill" onSuccess={async (cre)=>{
                    googleHandle.mutate({
                        token : cre.credential!
                    })
                    
                }} onError={() =>{
                    console.log("something went wrong!")
                }}>

                </GoogleLogin>
            </GoogleOAuthProvider>
        </div>
    </div>
}