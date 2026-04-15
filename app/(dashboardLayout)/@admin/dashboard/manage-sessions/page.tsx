// app/admin/manage-sessions/page.tsx
import SessionTable from "@/components/Tables/AllSessionsTable";
import { env } from "@/configs/env";
import { IAdminGetAllSessions } from "@/Interfaces/Admin.interfaces";
import { cookies } from "next/headers";

export default async function ManageSessionsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const res = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/admins/all-sessions`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    next: { revalidate: 0 }, // Ensure fresh data on every visit
  });

  const responseData = await res.json();
  const sessions: IAdminGetAllSessions[] = responseData.data || [];

  return (
    <div className="p-6 sm:p-10 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Manage Sessions</h1>
          <p className="text-gray-500 mt-2">Monitor, review, and manage all tutor sessions across the platform.</p>
        </div>

        <SessionTable initialSessions={sessions} token={token} />
      </div>
    </div>
  );
}