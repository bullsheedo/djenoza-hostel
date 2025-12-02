import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { getRoomById, getAllRooms } from "@/lib/data";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const rooms = getAllRooms();
  return rooms.map((room) => ({ id: room.id.toString() }));
}

export default async function RoomDetailPage({ params }: PageProps) {
  const { id } = await params;
  const room = getRoomById(parseInt(id));

  if (!room) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      {/* Gallery Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {/* Main Image */}
            <div className="h-64 md:h-96 bg-gradient-to-br from-black/5 to-black/20 flex items-center justify-center">
              <span className="text-black/30">Main Image</span>
            </div>
            {/* Secondary Images */}
            <div className="grid grid-cols-2 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-32 md:h-[calc(12rem-0.25rem)] bg-gradient-to-br from-black/5 to-black/15 flex items-center justify-center"
                >
                  <span className="text-black/30 text-sm">Image {i}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Room Details */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <Link
                  href="/rooms"
                  className="text-sm text-black/60 hover:text-black transition-colors"
                >
                  ← Back to Rooms
                </Link>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
                {room.name}
              </h1>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="bg-balboa text-black px-4 py-2 rounded-full text-sm font-medium">
                  {room.beds}
                </span>
                <span className="bg-balboa text-black px-4 py-2 rounded-full text-sm font-medium">
                  Up to {room.capacity} guest{room.capacity > 1 ? "s" : ""}
                </span>
              </div>

              <div className="bg-balboa p-6 md:p-8 rounded-2xl mb-8">
                <h2 className="text-xl font-semibold text-black mb-4">
                  About This Room
                </h2>
                <p className="text-black/80 leading-relaxed">
                  {room.longDescription}
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-semibold text-black mb-4">
                  Amenities
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {room.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2 text-black/80"
                    >
                      <span className="w-2 h-2 bg-black rounded-full" />
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking Panel */}
            <div className="lg:col-span-1">
              <Card variant="white" hover={false} className="sticky top-24 p-6 border border-black/10">
                <div className="text-center mb-6">
                  <span className="text-4xl font-bold text-black">€{room.price}</span>
                  <span className="text-black/70">/night</span>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Check-in
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white text-base min-h-[48px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Check-out
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white text-base min-h-[48px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Guests
                    </label>
                    <select
                      className="w-full px-4 py-3 border border-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white appearance-none cursor-pointer text-base min-h-[48px]"
                      style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23000'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.25rem' }}
                    >
                      {Array.from({ length: room.capacity }, (_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1} Guest{i > 0 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <Link href={`/booking?room=${room.id}`}>
                  <Button variant="cta" className="w-full" size="lg">
                    Reserve Now
                  </Button>
                </Link>

                <p className="text-center text-sm text-black/60 mt-4">
                  You won&apos;t be charged yet
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

