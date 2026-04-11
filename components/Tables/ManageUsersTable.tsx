"use client";

import { useState } from "react";
import { Trash2, UserCheck, UserX, Loader2, Mail, ShieldAlert, Search } from "lucide-react";
import { env } from "@/configs/env";
import { toast } from "sonner";

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    status: "ACTIVE" | "BLOCKED";
    image: string;
}

export default function ManageUsersTable({ initialUsers }: { initialUsers: User[] }) {
    const [users, setUsers] = useState<User[]>(initialUsers);
    const [loadingId, setLoadingId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState(""); // Search state

    // --- Search Logic ---
    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleToggleStatus = async (user: User) => {
        const newStatus = user.status === "ACTIVE" ? "BLOCKED" : "ACTIVE";
        setLoadingId(user.id);

        try {
            await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/admins/update-status/${user.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ status: newStatus }),
            });

            setUsers((prev) =>
                prev.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u))
            );
            toast.success(`User is now ${newStatus.toLowerCase()}`);
        } catch (error) {
            toast.error("Failed to update user status");
        } finally {
            setLoadingId(null);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this user?")) return;

        setLoadingId(id);
        try {
            await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/admins/delete-user/${id}`, {
                method: "DELETE",
                credentials: "include"
            });
            setUsers((prev) => prev.filter((u) => u.id !== id));
            toast.success("User deleted successfully");
        } catch (error) {
            toast.error("Failed to delete user");
        } finally {
            setLoadingId(null);
        }
    };

    return (
        <div className="space-y-4">
            {/* Search Input Bar */}
            <div className="relative max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm"
                />
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-200">
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">User</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Role</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredUsers.length > 0 ? (
                                filteredUsers.map((user) => (
                                    <tr key={user.id} className="group hover:bg-blue-50/20 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={user.image || `https://ui-avatars.com/api/?name=${user.name}`}
                                                    alt={user.name}
                                                    className="w-10 h-10 rounded-full object-cover border"
                                                />
                                                <div>
                                                    <div className="font-bold text-gray-900">{user.name}</div>
                                                    <div className="flex items-center text-xs text-gray-400 gap-1">
                                                        <Mail size={12} /> {user.email}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-xs font-bold px-2 py-1 rounded bg-gray-100 text-gray-600 uppercase">
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.status === "ACTIVE" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    disabled={loadingId === user.id}
                                                    onClick={() => handleToggleStatus(user)}
                                                    className={`p-2 rounded-lg border transition-all ${user.status === "ACTIVE"
                                                            ? "hover:bg-red-50 text-orange-600 border-transparent hover:border-orange-200"
                                                            : "hover:bg-green-50 text-green-600 border-transparent hover:border-green-200"
                                                        }`}
                                                >
                                                    {loadingId === user.id ? (
                                                        <Loader2 size={18} className="animate-spin" />
                                                    ) : user.status === "ACTIVE" ? (
                                                        <UserX size={18} />
                                                    ) : (
                                                        <UserCheck size={18} />
                                                    )}
                                                </button>
                                                <button
                                                    disabled={loadingId === user.id}
                                                    onClick={() => handleDelete(user.id)}
                                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg border border-transparent hover:border-red-200 transition-all"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="py-20 text-center">
                                        <div className="flex flex-col items-center justify-center text-gray-400">
                                            <ShieldAlert className="w-10 h-10 mb-2" />
                                            <p className="font-medium text-gray-900">No matching users found</p>
                                            <p className="text-sm text-gray-500">Try adjusting your search query.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}