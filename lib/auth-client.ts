import { createAuthClient } from "better-auth/react";
import { env } from "@/configs/env";

const authClient = createAuthClient({
    baseURL: env.NEXT_PUBLIC_BETTER_AUTH_BASE_URL,
    fetchOptions: {
        credentials: 'include'
    }
    
})


export default authClient;