import { env } from "@/configs/env";

export const uploadImage=async(imageFile:File)=>{
    const formData = new FormData();
    formData.append("image", imageFile);
    formData.append("upload_preset", "tutora");
    const response = await fetch(`${env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_API}`, {
        method: "POST",
        body: formData,
    });
    const data: { secure_url: string } = await response.json();
    return data.secure_url;
}