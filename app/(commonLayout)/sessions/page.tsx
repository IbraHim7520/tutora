"use client"
import { Search, Filter, BookOpen } from "lucide-react";
import SessionCard from "@/components/SessionCard";
import { useEffect, useState, useCallback } from "react";
import { UserSession } from "@/Utils/clientSideSession";
import { env } from "@/configs/env";
import { IUserGetMyBookings, IUserGetSessionData } from "@/Interfaces/User.interface";

const SessionPage = () => {
  const [allSessions, setAllSessions] = useState<IUserGetSessionData[]>([]);
  const [filteredSessions, setFilteredSessions] = useState<IUserGetSessionData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [bookingData, setBookings] = useState<IUserGetMyBookings[]>([]);
  const { user } = UserSession();

  const fetchSessions = async () => {
    try {
      const SRes = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/users/all-sessions`);
      const SData = await SRes.json();
      const sessions = SData?.data || [];
      setAllSessions(sessions);
      setFilteredSessions(sessions);
    } catch (error) {
      console.error("Failed to fetch sessions:", error);
    }
  };

  const fetchMyBookings = useCallback(async () => {
    if (!user?.id) return;
    try {
      const res = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/users/my-bookings/${user.id}`, {
        credentials: "include",
        method: "GET",
        cache: "no-store"
      });
      const data = await res.json();
      setBookings(data.data || []);
    } catch (error) {
      console.error("Fetch booking error:", error);
    }
  }, [user?.id]);

  // Initial Data Load
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      await Promise.all([fetchSessions(), fetchMyBookings()]);
      setIsLoading(false);
    };
    loadData();
  }, [fetchMyBookings]);

  const handleSessionSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value.toLowerCase();
    const filtered = allSessions.filter((session) =>
      session.title.toLowerCase().includes(query) ||
      session.description.toLowerCase().includes(query) ||
      session.tutor?.user?.name?.toLowerCase().includes(query)
    );
    setFilteredSessions(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20">
      {/* Header logic remains same... */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* ... Search bar etc ... */}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-10">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, n) => (
              <div key={n} className="h-80 bg-gray-200 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : filteredSessions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSessions.map((session) => (
              <SessionCard
                key={session.id}
                data={session}
                isBooked={bookingData.some((b) => b.id === session.id)}
                onBookingSuccess={fetchMyBookings} // Pass the refetch function
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <BookOpen size={48} className="text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900">No sessions found</h3>
            <p className="text-gray-400">Try adjusting your search terms.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default SessionPage;