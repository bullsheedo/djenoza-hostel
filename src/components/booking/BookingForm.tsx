"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { Room, getAllRooms } from "@/lib/data";

interface BookingData {
  roomId: number | null;
  checkIn: string;
  checkOut: string;
  guests: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

const steps = ["Select Room", "Dates & Guests", "Your Details", "Confirm"];

export default function BookingForm({ initialRoomId }: { initialRoomId?: number }) {
  const [currentStep, setCurrentStep] = useState(initialRoomId ? 1 : 0);
  const [bookingData, setBookingData] = useState<BookingData>({
    roomId: initialRoomId || null,
    checkIn: "",
    checkOut: "",
    guests: 1,
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
  });

  const rooms = getAllRooms();
  const selectedRoom = rooms.find((r) => r.id === bookingData.roomId);

  const updateData = (field: keyof BookingData, value: string | number | null) => {
    setBookingData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const calculateTotal = () => {
    if (!selectedRoom || !bookingData.checkIn || !bookingData.checkOut) return 0;
    const nights = Math.ceil(
      (new Date(bookingData.checkOut).getTime() - new Date(bookingData.checkIn).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    return nights > 0 ? nights * selectedRoom.price : 0;
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8 px-4">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center">
            <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
              index <= currentStep ? "bg-black text-white" : "bg-black/10 text-black/50"
            }`}>
              {index + 1}
            </div>
            <span className={`ml-2 hidden sm:block text-sm ${
              index <= currentStep ? "text-black" : "text-black/50"
            }`}>
              {step}
            </span>
            {index < steps.length - 1 && (
              <div className={`w-8 sm:w-16 h-0.5 mx-2 ${
                index < currentStep ? "bg-black" : "bg-black/10"
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <Card variant="white" hover={false} className="p-6 md:p-8 border border-black/10">
        {/* Step 0: Select Room */}
        {currentStep === 0 && (
          <div>
            <h2 className="text-2xl font-bold text-black mb-6">Select Your Room</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rooms.map((room) => (
                <button
                  key={room.id}
                  onClick={() => updateData("roomId", room.id)}
                  className={`p-4 rounded-xl text-left transition-all ${
                    bookingData.roomId === room.id
                      ? "bg-black text-white"
                      : "bg-balboa hover:bg-balboa-dark text-black"
                  }`}
                >
                  <h3 className="font-semibold mb-1">{room.name}</h3>
                  <p className={`text-sm mb-2 ${bookingData.roomId === room.id ? "text-white/70" : "text-black/70"}`}>
                    {room.beds} • Up to {room.capacity} guests
                  </p>
                  <p className="font-bold">€{room.price}/night</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Dates & Guests */}
        {currentStep === 1 && (
          <div>
            <h2 className="text-2xl font-bold text-black mb-6">Select Dates & Guests</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-black mb-2">Check-in Date</label>
                <input
                  type="date"
                  value={bookingData.checkIn}
                  onChange={(e) => updateData("checkIn", e.target.value)}
                  className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white text-base min-h-[48px]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-2">Check-out Date</label>
                <input
                  type="date"
                  value={bookingData.checkOut}
                  onChange={(e) => updateData("checkOut", e.target.value)}
                  className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white text-base min-h-[48px]"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-black mb-2">Number of Guests</label>
                <select
                  value={bookingData.guests}
                  onChange={(e) => updateData("guests", parseInt(e.target.value))}
                  className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white appearance-none cursor-pointer text-base"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23000'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.25rem' }}
                >
                  {Array.from({ length: selectedRoom?.capacity || 4 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1} Guest{i > 0 ? "s" : ""}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Guest Details */}
        {currentStep === 2 && (
          <div>
            <h2 className="text-2xl font-bold text-black mb-6">Your Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-black mb-2">First Name</label>
                <input
                  type="text"
                  value={bookingData.firstName}
                  onChange={(e) => updateData("firstName", e.target.value)}
                  className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white text-base min-h-[48px]"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-2">Last Name</label>
                <input
                  type="text"
                  value={bookingData.lastName}
                  onChange={(e) => updateData("lastName", e.target.value)}
                  className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white text-base min-h-[48px]"
                  placeholder="Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-2">Email</label>
                <input
                  type="email"
                  value={bookingData.email}
                  onChange={(e) => updateData("email", e.target.value)}
                  className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white text-base min-h-[48px]"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-2">Phone</label>
                <input
                  type="tel"
                  value={bookingData.phone}
                  onChange={(e) => updateData("phone", e.target.value)}
                  className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white text-base min-h-[48px]"
                  placeholder="+34 234 567 890"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-black mb-2">Special Requests</label>
                <textarea
                  value={bookingData.specialRequests}
                  onChange={(e) => updateData("specialRequests", e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black resize-none bg-white text-base"
                  placeholder="Any special requests or requirements..."
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {currentStep === 3 && (
          <div>
            <h2 className="text-2xl font-bold text-black mb-6">Confirm Your Booking</h2>
            <div className="bg-balboa rounded-xl p-6 mb-6">
              <h3 className="font-semibold text-black mb-4">Booking Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-black/70">Room</span>
                  <span className="text-black font-medium">{selectedRoom?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/70">Check-in</span>
                  <span className="text-black font-medium">{bookingData.checkIn}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/70">Check-out</span>
                  <span className="text-black font-medium">{bookingData.checkOut}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/70">Guests</span>
                  <span className="text-black font-medium">{bookingData.guests}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/70">Guest Name</span>
                  <span className="text-black font-medium">{bookingData.firstName} {bookingData.lastName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/70">Email</span>
                  <span className="text-black font-medium">{bookingData.email}</span>
                </div>
                <div className="border-t border-black/10 pt-3 mt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-black">Total</span>
                    <span className="text-black">€{calculateTotal()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-black/10">
          {currentStep > 0 ? (
            <Button variant="secondary" onClick={prevStep}>
              Back
            </Button>
          ) : (
            <div />
          )}
          {currentStep < steps.length - 1 ? (
            <Button
              variant="cta"
              onClick={nextStep}
              disabled={
                (currentStep === 0 && !bookingData.roomId) ||
                (currentStep === 1 && (!bookingData.checkIn || !bookingData.checkOut)) ||
                (currentStep === 2 && (!bookingData.firstName || !bookingData.email))
              }
            >
              Continue
            </Button>
          ) : (
            <Button variant="cta" onClick={() => alert("Booking confirmed! (Demo)")}>
              Confirm & Pay
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}

