import { Suspense } from "react";

export default function AuthLayout({children} : LayoutProps<"/auth">){
    return <Suspense fallback={<div>Loading...</div>}>
        {children}
    </Suspense>
}