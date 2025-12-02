import Link from "next/link";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { getAllRooms } from "@/lib/data";

export default function RoomsPage() {
  const rooms = getAllRooms();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-balboa py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6">
            Our Rooms
          </h1>
          <p className="text-lg md:text-xl text-black/70 max-w-2xl mx-auto">
            From cozy dorms to beachfront bungalows, find your perfect space to
            rest and recharge.
          </p>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {rooms.map((room) => (
              <Card key={room.id} variant="balboa" className="overflow-hidden">
                <div className="h-56 bg-gradient-to-br from-black/5 to-black/20 flex items-center justify-center">
                  <span className="text-black/30 text-sm">Room Image</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs bg-black/10 text-black px-2 py-1 rounded-full">
                      {room.beds}
                    </span>
                    <span className="text-xs bg-black/10 text-black px-2 py-1 rounded-full">
                      Up to {room.capacity} guest{room.capacity > 1 ? "s" : ""}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-black mb-2">
                    {room.name}
                  </h3>
                  <p className="text-black/70 text-sm mb-4 line-clamp-2">
                    {room.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.amenities.slice(0, 3).map((amenity) => (
                      <span
                        key={amenity}
                        className="text-xs text-black/60 border border-black/20 px-2 py-1 rounded"
                      >
                        {amenity}
                      </span>
                    ))}
                    {room.amenities.length > 3 && (
                      <span className="text-xs text-black/60 px-2 py-1">
                        +{room.amenities.length - 3} more
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-black/10">
                    <div>
                      <span className="text-2xl font-bold text-black">
                        €{room.price}
                      </span>
                      <span className="text-sm text-black/70">/night</span>
                    </div>
                    <Link href={`/rooms/${room.id}`}>
                      <Button variant="cta" size="sm">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-balboa">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Can&apos;t Decide?
          </h2>
          <p className="text-lg text-black/70 mb-8">
            Contact us and we&apos;ll help you find the perfect room for your stay.
          </p>
          <Link href="/booking">
            <Button variant="cta" size="lg">
              Start Booking
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

