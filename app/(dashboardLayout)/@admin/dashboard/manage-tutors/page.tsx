import TutorTable from "@/components/Tables/AllTutorsTable";
import { env } from "@/configs/env";
import { IAdminGetTutorsData } from "@/Interfaces/Admin.interfaces";



export default async function ManageTutorsPage() {
  const res = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/admins/all-tutors`, {
    cache: "no-store",
  });

  const responseData = await res.json();
  const tutors: IAdminGetTutorsData[] = responseData.data || [];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Manage Tutors</h1>
      <TutorTable initialTutors={tutors} />
    </div>
  );
}