"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { getAllRooms, Room } from "@/lib/data";

export default function AdminRoomsPage() {
  const rooms = getAllRooms();
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-black">Rooms</h1>
          <p className="text-black/70 mt-1">Manage your room inventory</p>
        </div>
        <Button variant="cta" onClick={() => setShowModal(true)}>
          + Add Room
        </Button>
      </div>

      {/* Mobile Cards View */}
      <div className="md:hidden space-y-4">
        {rooms.map((room) => (
          <Card key={room.id} variant="white" hover={false} className="border border-black/10 p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-16 h-16 bg-balboa rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xs text-black/50">IMG</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-black truncate">{room.name}</p>
                <p className="text-sm text-black/60">{room.beds}</p>
                <span className="inline-block mt-1 text-xs px-2 py-1 rounded-full bg-green-100 text-green-800">
                  Available
                </span>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-black/60">Type</span>
                <span className="text-black">{room.amenities.includes("Private Bathroom") ? "Private" : "Shared"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black/60">Capacity</span>
                <span className="text-black">{room.capacity} guest{room.capacity > 1 ? "s" : ""}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black/60">Price</span>
                <span className="text-black font-bold">€{room.price}/night</span>
              </div>
            </div>
            <div className="flex gap-4 mt-4 pt-3 border-t border-black/10">
              <button className="text-sm text-black/70 hover:text-black">Edit</button>
              <button className="text-sm text-red-600 hover:text-red-800">Delete</button>
            </div>
          </Card>
        ))}
      </div>

      {/* Desktop Table View */}
      <Card variant="white" hover={false} className="border border-black/10 hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead className="bg-balboa">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Room</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Type</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Capacity</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Price</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Status</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-black">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              {rooms.map((room) => (
                <tr key={room.id} className="hover:bg-black/[0.02]">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-balboa rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-xs text-black/50">IMG</span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-black truncate">{room.name}</p>
                        <p className="text-sm text-black/60 truncate">{room.beds}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-black/70 whitespace-nowrap">
                    {room.amenities.includes("Private Bathroom") ? "Private" : "Shared"}
                  </td>
                  <td className="px-6 py-4 text-sm text-black/70 whitespace-nowrap">
                    {room.capacity} guest{room.capacity > 1 ? "s" : ""}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-black whitespace-nowrap">
                    €{room.price}/night
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800 whitespace-nowrap">
                      Available
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="text-sm text-black/70 hover:text-black">Edit</button>
                      <button className="text-sm text-red-600 hover:text-red-800">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add Room Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card variant="white" hover={false} className="w-full max-w-lg">
            <div className="p-6 border-b border-black/10">
              <h2 className="text-xl font-bold text-black">Add New Room</h2>
            </div>
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-black mb-2">Room Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white text-base min-h-[48px]"
                  placeholder="e.g., Deluxe Ocean View"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Price/Night (€)</label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white text-base min-h-[48px]"
                    placeholder="150"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Capacity</label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white text-base min-h-[48px]"
                    placeholder="2"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-2">Description</label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black resize-none bg-white text-base"
                  placeholder="Describe the room..."
                />
              </div>
            </div>
            <div className="p-6 border-t border-black/10 flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button variant="cta" onClick={() => setShowModal(false)}>
                Add Room
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

