"use client";

import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import CategoryForm from "@/Forms/CreateCategoryForm";
import { IAdminGetCategory } from "@/Interfaces/Admin.interfaces";
import { CategoryStatus } from "@/Interfaces/enums";
import { env } from "@/configs/env";
import { toast } from "sonner";

export default function CategoriesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categories, setCategories] = useState<IAdminGetCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/admins/get-all-category`); // Replace with your endpoint
      const result = await response.json();
      if(result.success){
        setCategories(result.data);
      }else{
        toast.error(result.message || "Failed to fetch categories");  
        setCategories([])
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      setCategories([])
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleStatusChange = async (id: string, currentStatus: boolean) => {
    try {
      setCategories((prev) =>
        prev.map((cat) => (cat.id === id ? { ...cat, isActive: !currentStatus } : cat))
      );

      const response = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/admins/update-category/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: currentStatus ? CategoryStatus.INACTIVE : CategoryStatus.ACTIVE,
        }),
      });
      const result = await response.json();
      if(result.success){
        toast.success(result.message);
      }else{
        toast.error(result.message || "Failed to update status");
        fetchCategories();
      }
    } catch (error) {
      console.error("Failed to update status", error);
      fetchCategories();
    }
  };
  const handleCategoryDelete = async(catId:string)=>{
    try {
      const response = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/admins/delete-category/${catId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const result = await response.json();
      if(result.success){
        toast.success(result.message);
        setCategories((prev) => prev.filter((cat) => cat.id !== catId));
      }else{
        toast.error(result.message || "Failed to delete category");
      }
    } catch (error) {
      console.error("Failed to delete category", error);
      fetchCategories();
    }
  }
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10 relative text-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
            <p className="text-gray-500 text-sm mt-1">Manage product categories and visibility.</p>
          </div>
          {!isLoading && categories.length > 0 && (
            <div className="text-sm font-medium text-gray-400 bg-white px-4 py-1.5 rounded-full border border-gray-200 shadow-sm">
              {categories.length} Categories
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-200">
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Title</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Description</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Status</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
                      <p className="text-gray-500 font-medium">Fetching categories...</p>
                    </div>
                  </td>
                </tr>
              ) : categories.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-20 text-center">
                    <div className="flex flex-col items-center gap-3 text-gray-400">
                      <div>
                        <p className="text-lg font-semibold text-gray-600">No categories found</p>
                        <p className="text-sm">Get started by creating your first category.</p>
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                categories.map((category) => (
                  <tr key={category.id} className="group hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-800">{category.title}</div>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      <div className="line-clamp-1 max-w-[250px]">{category.description || "No description"}</div>
                    </td>

                    <td className="px-6 py-4">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={category.status === CategoryStatus.ACTIVE}
                          onChange={() => handleStatusChange(category.id , category.status === CategoryStatus.ACTIVE)}
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        <span className={`ml-3 text-xs font-bold uppercase ${category.status === CategoryStatus.ACTIVE ? 'text-blue-600' : 'text-gray-400'}`}>
                          {category.status}
                        </span>
                      </label>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={()=>handleCategoryDelete(category.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-white rounded-lg border border-transparent hover:border-gray-200 transition-all">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-10 right-10 bg-gray-900 text-white flex items-center gap-2 px-6 py-4 rounded-full shadow-2xl hover:bg-blue-600 hover:scale-105 active:scale-95 transition-all z-40"
      >
        <Plus size={20} strokeWidth={3} />
        <span className="font-bold uppercase tracking-widest text-xs">Create New</span>
      </button>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl animate-in zoom-in duration-300">
            <div className="p-6 border-b flex justify-between items-center bg-gray-50/50">
              <h3 className="text-xl font-bold">New Category</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-900 transition-colors text-2xl"
              >
                &times;
              </button>
            </div>
            <div className="p-6">
              <CategoryForm
                onClose={() => {
                  setIsModalOpen(false);
                  fetchCategories();
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}