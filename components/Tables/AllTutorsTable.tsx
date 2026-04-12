"use client";

import { useState } from "react";
import { IAdminGetTutorsData } from "@/Interfaces/Admin.interfaces";
import { RequestStatus } from "@/Interfaces/enums";
import { toast } from "sonner";
import { env } from "@/configs/env";

export default function TutorTable({ initialTutors }: { initialTutors: IAdminGetTutorsData[] }) {
  const [tutors, setTutors] = useState(initialTutors);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
       const res =  await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/admins/approve-tutor/${id}`, {
        method: "PATCH",
      });
      const data = await res.json()
      if(data.success){
        toast.success(data.message || "Tutor approved successfully")
        setTutors((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status: newStatus as any } : t))
      );
      }else{
        toast.error(data.message || "Failed to approve tutor")
      }      
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const handleToggleBan = async (id: string, currentBanStatus: boolean) => {
    try {
        const res = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/admins/ban-tutor/${id}`, {
        method: "PATCH",
        body: JSON.stringify({isBanned:!currentBanStatus}),
      });
      const data = await res.json()
      if(data.success){
        toast.success(data.message || "Tutor banned successfully")
        setTutors((prev) =>
        prev.map((t) => (t.id === id ? { ...t, isBanned: !currentBanStatus } : t))
      );
      }else{
        toast.error(data.message || "Failed to ban tutor")
      }      
    } catch (error) {
      console.error("Failed to toggle ban", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this tutor?")) return;

    try {
        const res = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/admins/delete-tutor/${id}`, {
        method: "DELETE",
      });
      const data = await res.json()
      if(data.success){
        toast.success(data.message || "Tutor deleted successfully")
        setTutors((prev) => prev.filter((t) => t.id !== id));
      }else{
        toast.error(data.message || "Failed to delete tutor")
      }      
    } catch (error) {
      console.error("Failed to delete", error);
    }
  };

  return (
    <div className="overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left text-gray-500">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
          <tr>
            <th className="px-6 py-3">Name</th>
            <th className="px-6 py-3">Designation</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3">Banned</th>
            <th className="px-6 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tutors.map((tutor) => (
            <tr key={tutor.id} className="bg-white border-b hover:bg-gray-50">
              <td className="px-6 py-4 font-medium text-gray-900">
                {tutor.user.name} <br />
                <span className="text-xs text-gray-400">{tutor.user.email}</span>
              </td>
              <td className="px-6 py-4">{tutor.designation}</td>
              <td className="px-6 py-4">
                {tutor.status === RequestStatus.PENDING ? (
                  <button
                    onClick={() => handleUpdateStatus(tutor.id, "Approved")}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold"
                  >
                    Approve
                  </button>
                ) : (
                  <span className="text-green-600 font-semibold">Approved</span>
                )}
              </td>
              <td className="px-6 py-4">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={tutor.isBanned}
                    onChange={() => handleToggleBan(tutor.id, tutor.isBanned)}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                </label>
              </td>
              <td className="px-6 py-4 text-right">
                <button
                  onClick={() => handleDelete(tutor.id)}
                  className="text-red-600 hover:underline font-medium"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}