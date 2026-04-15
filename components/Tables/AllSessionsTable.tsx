// app/admin/manage-sessions/SessionTable.tsx
"use client";

import React, { useState } from "react";
import { Trash2, Search, Calendar, Clock, User, ExternalLink } from "lucide-react";
import { IAdminGetAllSessions } from "@/Interfaces/Admin.interfaces";
import { env } from "@/configs/env";
import { toast } from "sonner";
import Image from "next/image";
import { SessionStatus } from "@/Interfaces/enums";

interface Props {
    initialSessions: IAdminGetAllSessions[];
    token?: string;
}

export default function SessionTable({ initialSessions, token }: Props) {
    const [sessions, setSessions] = useState(initialSessions);
    const [searchTerm, setSearchTerm] = useState("");

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this session? This action cannot be undone.")) return;

        try {
            const res = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/teachers/session-delete/${id}`, {
                method: "DELETE",
               credentials: "include",
            });

            if (res.ok) {
                setSessions((prev) => prev.filter((s) => s.id !== id));
                toast.success("Session deleted successfully");
            } else {
                const err = await res.json();
                toast.error(err.message || "Failed to delete session");
            }
        } catch (error) {
            toast.error("An error occurred while deleting");
        }
    };

    const filteredSessions = sessions.filter(
        (s) =>
            s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.tutor.user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                    type="text"
                    placeholder="Search by title or tutor..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white shadow-sm"
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr className="text-gray-500 text-xs font-semibold uppercase tracking-wider">
                                <th className="px-6 py-4">Tutor</th>
                                <th className="px-6 py-4">Session Info</th>
                                <th className="px-6 py-4">Schedule</th>
                                <th className="px-6 py-4">Fee</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredSessions.length > 0 ? (
                                filteredSessions.map((session) => (
                                    <tr key={session.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden relative border">
                                                    <Image
                                                        src={session.tutor.user.image || "/default-avatar.png"}
                                                        alt={session.tutor.user.name}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-900">{session.tutor.user.name}</p>
                                                    <p className="text-xs text-gray-500">{session.tutor.user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-medium text-gray-900 line-clamp-1">{session.title}</p>
                                            <p className="text-xs text-gray-500 line-clamp-1">{session.description}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col gap-1">
                                                <span className="text-xs flex items-center gap-1 text-gray-700">
                                                    <Calendar className="w-3 h-3" /> {session.date}
                                                </span>
                                                <span className="text-xs flex items-center gap-1 text-gray-500">
                                                    <Clock className="w-3 h-3" /> {session.fromTime} - {session.toTime}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm font-bold text-gray-900">${session.sessionFee}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${session.status === SessionStatus.CREATED
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-amber-100 text-amber-700"
                                                    }`}
                                            >
                                                {session.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => handleDelete(session.id)}
                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                title="Delete Session"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                                        No sessions found matching your criteria.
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