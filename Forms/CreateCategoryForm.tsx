"use client"
import { env } from "@/configs/env";
import { useState } from "react";
import { toast } from "sonner";

interface FormProps {
    onClose: () => void;
}

export default function CategoryForm({ onClose }: FormProps) {
    const [title, setTitle] = useState("");
    const [loading , setIsLoading] = useState(false)
    const [description, setDescription] = useState("");

    const handleClear = () => {
        setTitle("");
        setDescription("");
    };

    const handleSubmit = async(e: React.FormEvent) => {
        setIsLoading(true)
        e.preventDefault();
        // Logic to save data would go here
        // console.log({ title, description });
        const res = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/admins/create-category` , {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                title,
                description,
            }),
        })
        const result = await res.json();
        if(result.success){
            toast.success(result.message || "Category created successfully")
        }else{
            toast.error(result.message || "Failed to create category")
        }
        setIsLoading(false)
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Title
                </label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Web Development"
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                </label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter category details..."
                    rows={3}
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>

            <div className="flex gap-3 pt-2">
                <button
                    type="button"
                    onClick={handleClear}
                    className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-md hover:bg-gray-200 transition-colors"
                >
                    Clear
                </button>
                <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
                >
                    Create
                </button>
            </div>
        </form>
    );
}