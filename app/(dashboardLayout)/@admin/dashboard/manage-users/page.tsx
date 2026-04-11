import ManageUsersTable from "@/components/Tables/ManageUsersTable";
import { env } from "@/configs/env";
import { cookies } from "next/headers";

export default async function ManageUsersPage() {
  const cookieStore = (await cookies()).toString()
  const response = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/admins/all-users`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Cookie": cookieStore
    },
    next: { revalidate: 0 }, // Ensure fresh data on every request
  });

  const result = await response.json();
  const users = result?.data || []; // Adjust based on your API structure

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Manage Users</h1>
          <p className="text-gray-500 mt-1">View, block, or remove users from the system.</p>
        </div>

        <ManageUsersTable initialUsers={users} />
      </div>
    </div>
  );
}