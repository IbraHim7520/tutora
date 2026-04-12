"use client";
import React, { useState, useEffect } from "react";
import { Plus, Trash2, Search, X } from "lucide-react";
import { env } from "@/configs/env";
import { ITeacherActiveCategory } from "@/Interfaces/Teacher.interface";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

interface ISession {
    id: string;
    title: string;
    description: string;
    date: string;
    fromTime: string;
    toTime: string;
    sessionFee: number;
    category: string;
    status: "Active" | "Completed" | "Cancelled";
}

const TeacherSessionManagementPage = () => {
    
    const [sessions, setSessions] = useState<ISession[]>([]);
    const [categories, setCategories] = useState<ITeacherActiveCategory[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(false);
    const fetchCategory = async () => {
        try {
            const catRes = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/teachers/active-categories`)
            const catData = await catRes.json()
            setCategories(catData.data || [])
        } catch (err) {
            console.error("Error fetching data:", err);
        }
    }
    const fetchSession = async () => {
        try {
            const sessionRes = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/teachers/all-sessions`)
            const sessionData = await sessionRes.json()
            setSessions(sessionData.data || [])
        } catch (err) {
            console.error("Error fetching data:", err);
        }
    }


    useEffect(() => {
        fetchCategory()
        fetchSession()
    }, []);

    const handleCreateSession = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true)
        const formData = new FormData(e.currentTarget);
        const payload = Object.fromEntries(formData.entries());

        try {
            
            const sessionData = {
                title: payload.title,
                description: payload.description,
                date: payload.date,
                fromTime: payload.fromTime,
                toTime: payload.toTime,
                sessionFee: payload.sessionFee,
                categoryId: payload.categoryId
            }
            const res = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/teachers/create-session`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(sessionData),
            });
            const data = await res.json()
            if (res.ok) {
                fetchSession()
                setLoading(false)
                toast.success(data.message || "Session created successfully")
                setIsModalOpen(false);
            }
            else{
                setLoading(false)
                toast.error(data.message || "Failed to create session")
            }
        } catch (err) {
            setLoading(false)
            toast.error("Failed to create session")
            console.error(err);
        }
    };

    const updateStatus = async (sessionId: string, newStatus: string) => {
        try {
            await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/teacher/session-status/${sessionId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus }),
            });
            setSessions((prev) =>
                prev.map((s) => (s.id === sessionId ? { ...s, status: newStatus as any } : s))
            );
        } catch (err) {
            console.error(err);
        }
    };

    const deleteSession = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        try {
            await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/teacher/session/${id}`, { method: "DELETE" });
            setSessions((prev) => prev.filter((s) => s.id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    // Filtered List
    const filteredSessions = sessions.filter((s) =>
        s.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Session Management</h1>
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
                        <Plus className="w-4 h-4" /> Create New Session
                    </button>
                </div>
            </div>

            {/* Sessions Table */}
            <div className="bg-white rounded-xl shadow overflow-hidden border border-gray-200">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
                            <tr>
                                <th className="px-6 py-4">Session Info</th>
                                <th className="px-6 py-4">Schedule</th>
                                <th className="px-6 py-4">Fee</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredSessions.map((session) => (
                                <tr key={session.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{session.title}</div>
                                        <div className="text-sm text-gray-500">{session.category}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        <div>{session.date}</div>
                                        <div className="text-xs">
                                            {session.fromTime} - {session.toTime}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-700 font-medium">
                                        ${session.sessionFee.toFixed(2)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <select
                                            value={session.status}
                                            onChange={(e) => updateStatus(session.id, e.target.value)}
                                            className="text-sm border rounded-md p-1 focus:ring-1 focus:ring-blue-500"
                                        >
                                            <option value="Active">Active</option>
                                            <option value="Completed">Completed</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => deleteSession(session.id)}
                                            className="text-red-500 hover:text-red-700 p-2"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Create Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center p-6 border-b">
                            <h2 className="text-xl font-bold">Create New Session</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateSession} className="p-6 space-y-4">
                            <input name="title" placeholder="Session Title" required className="w-full border rounded-lg p-2" />
                            <textarea name="description" placeholder="Description" required className="w-full border rounded-lg p-2 h-24" />

                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2">
                                    <label className="text-xs font-semibold text-gray-500">Category</label>
                                    <select name="categoryId" required className="w-full border rounded-lg p-2">
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>{cat.title}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500">Date</label>
                                    <input name="date" type="date" required className="w-full border rounded-lg p-2" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500">Fee ($)</label>
                                    <input name="sessionFee" type="number" step="0.01" required className="w-full border rounded-lg p-2" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500">From</label>
                                    <input name="fromTime" type="time" required className="w-full border rounded-lg p-2" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500">To</label>
                                    <input name="toTime" type="time" required className="w-full border rounded-lg p-2" />
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="submit" className="flex-1 bg-blue-600 text-center text-white py-2 rounded-lg font-semibold hover:bg-blue-700">
                                    Create Session
                                </button>
                                <button type="reset" className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-200">
                                    Clear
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