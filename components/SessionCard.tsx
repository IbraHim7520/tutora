"use client";

import React, { useState } from "react";
import { Calendar, Clock, Timer, Users, Star, Loader2, ArrowRight } from "lucide-react";
import { IUserGetSessionData } from "@/Interfaces/User.interface";
import { UserSession } from "@/Utils/clientSideSession";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { env } from "@/configs/env";
import Swal from "sweetalert2";
import ReviewModal from "./ReviewModalBox";

interface SessionCardProps {
  data: IUserGetSessionData;
  isBooked: boolean;
  onBookingSuccess: () => Promise<void>;
}

const SessionCard = ({ data, isBooked, onBookingSuccess }: SessionCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);
  const router = useRouter();
  const { user } = UserSession();

  // --- Helpers ---
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (timeStr: string) => {
    return new Date(timeStr).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getDuration = (from: string, to: string) => {
    const start = new Date(from);
    const end = new Date(to);
    const diff = Math.abs(end.getTime() - start.getTime());
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${mins > 0 ? mins + "m" : ""}`;
  };

  // --- Handlers ---
  const handleSessionBook = async (sessionId: string) => {
    if (!user?.id) {
      toast.error("Please login before booking a session.");
      router.push("/login");
      return;
    }

    const result = await Swal.fire({
      title: "Confirm Booking",
      text: `Would you like to book "${data.title}"?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#4f46e5",
      confirmButtonText: "Yes, book it!",
    });

    if (result.isConfirmed) {
      try {
        setIsBooking(true);
        const res = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/users/booking`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user.id,
            categoryId: data.categoryId,
            tutorSessionId: sessionId,
          }),
          credentials: "include",
        });

        const resultData = await res.json();

        if (resultData.success) {
          await onBookingSuccess();
          Swal.fire("Success!", "Session booked successfully.", "success");
        } else {
          Swal.fire("Error", resultData.message || "Failed to book", "error");
        }
      } catch (error) {
        toast.error("An error occurred during booking.");
      } finally {
        setIsBooking(false);
      }
    }
  };

  const handleReviewSubmit = async (rating: number, comment: string) => {
    if (!user?.id) return;

    try {
      setIsReviewing(true);
      const res = await fetch(`${env.NEXT_PUBLIC_BACKKEND_URL}/users/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          tutorSessionId: data.id,
          rating,
          comment,
        }),
        credentials: "include",
      });

      const result = await res.json();

      if (result.success) {
        toast.success("Thank you for your review!");
        setIsModalOpen(false);
      } else {
        toast.error(result.message || "Failed to submit review");
      }
    } catch (error) {
      toast.error("Error submitting review.");
    } finally {
      setIsReviewing(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col h-full group">
      <div className="p-6 flex flex-col h-full grow">
        <div className="flex justify-between items-start mb-3 gap-2">
          <h3 className="text-lg font-bold text-gray-900 leading-tight line-clamp-2">
            {data.title}
          </h3>
          <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg shrink-0">
            <Star size={14} className="fill-amber-400 text-amber-400" />
            <span className="text-xs font-bold text-amber-700">4.5</span>
          </div>
        </div>

        <p className="text-sm text-gray-500 line-clamp-2 mb-6 grow">
          {data.description}
        </p>

        <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-6">
          <div className="flex items-center text-gray-600 gap-2">
            <Calendar size={16} className="text-indigo-500" />
            <span className="text-xs font-medium">{formatDate(data.date)}</span>
          </div>
          <div className="flex items-center text-gray-600 gap-2">
            <Timer size={16} className="text-indigo-500" />
            <span className="text-xs font-medium">{getDuration(data.fromTime, data.toTime)}</span>
          </div>
          <div className="flex items-center text-gray-600 gap-2">
            <Clock size={16} className="text-indigo-500" />
            <span className="text-xs font-medium uppercase">{formatTime(data.fromTime)}</span>
          </div>
          <div className="flex items-center text-gray-600 gap-2">
            <Users size={16} className="text-indigo-500" />
            <span className="text-xs font-medium">
              {data.sessionFee > 0 ? `$${data.sessionFee}` : "Free"}
            </span>
          </div>
        </div>

        <div className="mt-auto">
          {isBooked ? (
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full py-2.5 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-xl hover:bg-emerald-600 hover:text-white transition-all text-sm font-semibold flex items-center justify-center gap-2"
            >
              <Star size={16} />
              Give Review
            </button>
          ) : (
            <button
              disabled={isBooking}
              onClick={() => handleSessionBook(data.id)}
              className="w-full py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isBooking ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Booking...
                </>
              ) : (
                <>
                  Book Now
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {isModalOpen && (
        <ReviewModal
          isOpen={isModalOpen}
          onClose={() => !isReviewing && setIsModalOpen(false)}
          sessionTitle={data.title}
          isSubmitting={isReviewing}
          onSubmit={handleReviewSubmit}
        />
      )}
    </div>
  );
};

export default SessionCard;