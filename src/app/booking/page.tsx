"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import BookingForm from "@/components/booking/BookingForm";

function BookingContent() {
  const searchParams = useSearchParams();
  const roomIdParam = searchParams.get("room");
  const initialRoomId = roomIdParam ? parseInt(roomIdParam) : undefined;

  return <BookingForm initialRoomId={initialRoomId} />;
}

export default function BookingPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-balboa py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4">
            Book Your Stay
          </h1>
          <p className="text-lg text-black/70 max-w-2xl mx-auto">
            Complete your reservation in a few simple steps
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-12 md:py-16 bg-white">
        <Suspense fallback={<div className="text-center">Loading...</div>}>
          <BookingContent />
        </Suspense>
      </section>
    </div>
  );
}

