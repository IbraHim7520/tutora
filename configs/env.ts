// NEXT_CLOUDE_NAME = dx8bgm921
// NEXT_PUBLIC_CLOUDINARY_UPLOAD_API = https://api.cloudinary.com/v1_1/dx8bgm921/image/upload


// NEXT_PUBLIC_BACKKEND_URL = http://localhost:8000  #for local

// #NEXT_PUBLIC_BACKKEND_URL = https://tutora-server.vercel.app/ #for production

export const env = {
    NEXT_CLOUDE_NAME: process.env.NEXT_PUBLIC_CLOUDE_NAME as string,
    NEXT_PUBLIC_CLOUDINARY_UPLOAD_API: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_API as string,
    NEXT_PUBLIC_BACKKEND_URL: process.env.NEXT_PUBLIC_BACKKEND_URL as string,
    NEXT_PUBLIC_BETTER_AUTH_BASE_URL: process.env.NEXT_PUBLIC_BETTER_AUTH_BASE_URL as string
}