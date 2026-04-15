"use client";
import React, { useState, useEffect } from "react";
import { Plus, Trash2, Search, X, Inbox, Clock, Calendar } from "lucide-react";
import { env } from "@/configs/env";
import { ITeacherActiveCategory, ITeacherGetSession } from "@/Interfaces/Teacher.interface";
import { toast } from "sonner";
import { SessionStatus } from "@/Interfaces/enums";

const TeacherSessionManagementPage = () => {
    const [sessions, setSessions] = useState<ITeacherGetSession[]>([]);
    const [categories, setCategories] = useState<ITeacherActiveCategory[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(false);
    const [sessionLoading, setSessionLoading] = useState(true);

    const fetchCategory = async () => {
        try {
            const catRes = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/teachers/active-categories`);
            const catData = await catRes.json();
            setCategories(catData.data || []);
        } catch (err) {
            console.error("Error fetching categories:", err);
        }
    };

    const fetchSession = async () => {
        setSessionLoading(true);
        try {
            const sessionRes = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/teachers/all-sessions`);
            const sessionData = await sessionRes.json();
            setSessions(sessionData.data || []);
        } catch (err) {
            toast.error("Failed to load sessions");
            console.error("Error fetching sessions:", err);
        } finally {
            setSessionLoading(false);
        }
    };

    useEffect(() => {
        fetchCategory();
        fetchSession();
    }, []);

    const handleCreateSession = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        const payload = Object.fromEntries(formData.entries());

        try {
            const res = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/teachers/create-session`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...payload,
                    sessionFee: Number(payload.sessionFee),
                }),
            });
            const data = await res.json();
            if (res.ok) {
                fetchSession();
                toast.success(data.message || "Session created successfully");
                setIsModalOpen(false);
            } else {
                toast.error(data.message || "Failed to create session");
            }
        } catch (err) {
            toast.error("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (sessionId: string, newStatus: string) => {
        try {
            const res = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/teachers/update-session-status/${sessionId}`, {
                method: "PATCH",
                credentials:"include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus }),
            });
            if (res.ok) {
                setSessions((prev) =>
                    prev.map((s) => (s.id === sessionId ? { ...s, status: newStatus as any } : s))
                );
                toast.success("Status updated");
            }
        } catch (err) {
            toast.error("Failed to update status");
        }
    };

    const deleteSession = async (id: string) => {
        if (!confirm("Are you sure you want to delete this session?")) return;
        try {
            const res = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/teachers/session-delete/${id}`, { method: "DELETE" , credentials:"include"});
            if (res.ok) {
                setSessions((prev) => prev.filter((s) => s.id !== id));
                toast.success("Session deleted");
            }
        } catch (err) {
            toast.error("Failed to delete session");
        }
    };

    const filteredSessions = sessions.filter((s) =>
        s.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Session Management</h1>
                    <p className="text-sm text-gray-500">Create and manage your upcoming teaching sessions</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search sessions..."
                            className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none w-full sm:w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                        <Plus className="w-4 h-4" /> Create Session
                    </button>
                </div>
            </div>

            {/* Table Container */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
                            <tr>
                                <th className="px-6 py-4">Session & Category</th>
                                <th className="px-6 py-4">Schedule</th>
                                <th className="px-6 py-4">Fee</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {sessionLoading ? (
                                // Loading Skeleton Rows
                                [...Array(3)].map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan={5} className="px-6 py-8">
                                            <div className="h-4 bg-gray-100 rounded w-3/4 mb-2"></div>
                                            <div className="h-3 bg-gray-50 rounded w-1/2"></div>
                                        </td>
                                    </tr>
                                ))
                            ) : filteredSessions.length > 0 ? (
                                filteredSessions.map((session) => (
                                    <tr key={session.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-900">{session.title}</div>
                                            <div className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700 mt-1">
                                                {session.category.title}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            <div className="flex items-center gap-1.5 mb-1">
                                                <Calendar className="w-3.5 h-3.5 text-gray-400" />
                                                new Date(session.date)                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                                <Clock className="w-3.5 h-3.5 text-gray-400" />
                                                {session.fromTime} - {session.toTime}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-gray-900 font-semibold text-sm">
                                                ${session.sessionFee.toLocaleString()}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <select
                                                value={session.status}
                                                onChange={(e) => updateStatus(session.id, e.target.value)}
                                                className={`text-xs font-medium border rounded-full px-3 py-1 outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer
                                                    ${session.status === SessionStatus.CREATED ? 'bg-green-50 text-green-700 border-green-100' :
                                                        session.status === SessionStatus.FINISHED ? 'bg-gray-100 text-gray-700 border-gray-200' :
                                                            'bg-red-50 text-red-700 border-red-100'}`}
                                            >
                                                <option value={SessionStatus.CREATED}>Active</option>
                                                <option value={SessionStatus.FINISHED}>Completed</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => deleteSession(session.id)}
                                                className="text-gray-400 hover:text-red-600 p-2 transition-colors rounded-lg hover:bg-red-50"
                                                title="Delete Session"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                // Empty State
                                <tr>
                                    <td colSpan={5} className="px-6 py-20 text-center">
                                        <div className="flex flex-col items-center justify-center text-gray-400">
                                            <Inbox className="w-12 h-12 mb-4 opacity-20" />
                                            <p className="text-lg font-medium text-gray-500">No sessions found</p>
                                            <p className="text-sm">Try adjusting your search or create a new session.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Create Modal - Optimized form handling */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
                        <div className="flex justify-between items-center p-6 border-b">
                            <h2 className="text-xl font-bold text-gray-800">Create New Session</h2>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateSession} className="p-6 space-y-4">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">Title</label>
                                <input name="title" placeholder="e.g., Advanced React Patterns" required className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">Description</label>
                                <textarea name="description" placeholder="What will students learn?" required className="w-full border rounded-lg p-2.5 h-24 focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2 space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Category</label>
                                    <select name="categoryId" required className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>{cat.title}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Date</label>
                                    <input name="date" type="date" required className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Fee ($)</label>
                                    <input name="sessionFee" type="number" step="0.01" required className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Start Time</label>
                                    <input name="fromTime" type="time" required className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">End Time</label>
                                    <input name="toTime" type="time" required className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none" />
                                </div>
                            </div>

                            <div className="flex gap-3 pt-6">
                                <button
                                    disabled={loading}
                                    type="submit"
                                    className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 transition-all"
                                >
                                    {loading ? "Creating..." : "Create Session"}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-lg font-semibold hover:bg-gray-200 transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TeacherSessionManagementPage;