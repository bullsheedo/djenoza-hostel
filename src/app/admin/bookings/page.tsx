"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const bookings = [
  { id: 1, guest: "John Smith", email: "john@example.com", room: "Ocean View Suite", checkIn: "2024-01-15", checkOut: "2024-01-18", guests: 2, total: 450, status: "Confirmed" },
  { id: 2, guest: "Sarah Johnson", email: "sarah@example.com", room: "Garden Retreat", checkIn: "2024-01-16", checkOut: "2024-01-19", guests: 2, total: 360, status: "Pending" },
  { id: 3, guest: "Mike Brown", email: "mike@example.com", room: "Shared Dorm", checkIn: "2024-01-17", checkOut: "2024-01-20", guests: 1, total: 105, status: "Confirmed" },
  { id: 4, guest: "Emily Davis", email: "emily@example.com", room: "Family Suite", checkIn: "2024-01-18", checkOut: "2024-01-22", guests: 4, total: 800, status: "Confirmed" },
  { id: 5, guest: "Tom Wilson", email: "tom@example.com", room: "Beachfront Bungalow", checkIn: "2024-01-20", checkOut: "2024-01-25", guests: 2, total: 1250, status: "Pending" },
  { id: 6, guest: "Lisa Garcia", email: "lisa@example.com", room: "Cozy Private Room", checkIn: "2024-01-21", checkOut: "2024-01-23", guests: 1, total: 160, status: "Cancelled" },
];

export default function AdminBookingsPage() {
  const [filter, setFilter] = useState("all");

  const filteredBookings = bookings.filter((booking) => {
    if (filter === "all") return true;
    return booking.status.toLowerCase() === filter;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-black">Bookings</h1>
          <p className="text-black/70 mt-1">Manage all reservations</p>
        </div>
        <Button variant="cta">Export CSV</Button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {["all", "confirmed", "pending", "cancelled"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
              filter === status
                ? "bg-black text-white"
                : "bg-balboa text-black hover:bg-black/10"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Mobile Cards View */}
      <div className="md:hidden space-y-4">
        {filteredBookings.map((booking) => (
          <Card key={booking.id} variant="white" hover={false} className="border border-black/10 p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-medium text-black">{booking.guest}</p>
                <p className="text-sm text-black/60">{booking.email}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                booking.status === "Confirmed"
                  ? "bg-green-100 text-green-800"
                  : booking.status === "Pending"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-red-100 text-red-800"
              }`}>
                {booking.status}
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-black/60">Room</span>
                <span className="text-black font-medium">{booking.room}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black/60">Check-in</span>
                <span className="text-black">{booking.checkIn}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black/60">Check-out</span>
                <span className="text-black">{booking.checkOut}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black/60">Guests</span>
                <span className="text-black">{booking.guests}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-black/10">
                <span className="text-black/60">Total</span>
                <span className="text-black font-bold">€{booking.total}</span>
              </div>
            </div>
            <div className="flex gap-3 mt-4 pt-3 border-t border-black/10">
              <button className="text-sm text-black/70 hover:text-black">View</button>
              {booking.status === "Pending" && (
                <button className="text-sm text-green-600 hover:text-green-800">Confirm</button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Desktop Table View */}
      <Card variant="white" hover={false} className="border border-black/10 hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead className="bg-balboa">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Guest</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Room</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Dates</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Guests</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Total</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Status</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-black">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-black/[0.02]">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-black">{booking.guest}</p>
                      <p className="text-sm text-black/60">{booking.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-black/70">{booking.room}</td>
                  <td className="px-6 py-4 text-sm text-black/70 whitespace-nowrap">
                    {booking.checkIn} → {booking.checkOut}
                  </td>
                  <td className="px-6 py-4 text-sm text-black/70">{booking.guests}</td>
                  <td className="px-6 py-4 text-sm font-medium text-black">€{booking.total}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${
                      booking.status === "Confirmed"
                        ? "bg-green-100 text-green-800"
                        : booking.status === "Pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="text-sm text-black/70 hover:text-black">View</button>
                      {booking.status === "Pending" && (
                        <button className="text-sm text-green-600 hover:text-green-800">Confirm</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <Card variant="balboa" hover={false} className="p-4">
          <p className="text-sm text-black/70">Total Revenue</p>
          <p className="text-2xl font-bold text-black">
            €{bookings.filter(b => b.status !== "Cancelled").reduce((sum, b) => sum + b.total, 0)}
          </p>
        </Card>
        <Card variant="balboa" hover={false} className="p-4">
          <p className="text-sm text-black/70">Confirmed Bookings</p>
          <p className="text-2xl font-bold text-black">
            {bookings.filter(b => b.status === "Confirmed").length}
          </p>
        </Card>
        <Card variant="balboa" hover={false} className="p-4">
          <p className="text-sm text-black/70">Pending Approval</p>
          <p className="text-2xl font-bold text-black">
            {bookings.filter(b => b.status === "Pending").length}
          </p>
        </Card>
      </div>
    </div>
  );
}

