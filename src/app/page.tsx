import Link from "next/link";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const rooms = [
  {
    id: 1,
    name: "Ocean View Suite",
    description: "Wake up to stunning ocean views in our premium suite",
    price: 150,
    image: "/rooms/ocean-view.jpg",
  },
  {
    id: 2,
    name: "Garden Retreat",
    description: "A peaceful escape surrounded by lush gardens",
    price: 120,
    image: "/rooms/garden.jpg",
  },
  {
    id: 3,
    name: "Cozy Private Room",
    description: "Comfortable and intimate space for solo travelers",
    price: 80,
    image: "/rooms/private.jpg",
  },
];



export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-balboa to-white">
        <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center opacity-30" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-black mb-6 leading-tight">
            Your Coastal
            <br />
            <span className="text-black/80">Escape Awaits</span>
          </h1>
          <p className="text-lg md:text-xl text-black/70 mb-8 max-w-2xl mx-auto">
            Experience boutique hospitality where the ocean meets comfort.
            Discover your perfect stay at Djenoza Hostel.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button variant="cta" size="lg">
                Book Your Stay
              </Button>
            </Link>
            <Link href="/rooms">
              <Button variant="secondary" size="lg">
                Explore Rooms
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Rooms Preview Section */}
      <section className="py-16 md:py-24 bg-balboa">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Our Rooms
            </h2>
            <p className="text-black/70 max-w-2xl mx-auto">
              From private suites to shared spaces, find your perfect accommodation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {rooms.map((room) => (
              <Card key={room.id} variant="white" className="overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-black/5 to-black/20 flex items-center justify-center">
                  <span className="text-black/30 text-sm">Room Image</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-black mb-2">
                    {room.name}
                  </h3>
                  <p className="text-black/70 text-sm mb-4">{room.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-black">
                      €{room.price}
                      <span className="text-sm font-normal text-black/70">/night</span>
                    </span>
                    <Link href={`/rooms/${room.id}`}>
                      <Button variant="cta" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/rooms">
              <Button variant="secondary" size="lg">
                View All Rooms
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Ready for Your Adventure?
          </h2>
          <p className="text-lg text-black/70 mb-8">
            Book now and experience the perfect blend of comfort and coastal charm.
          </p>
          <Link href="/booking">
            <Button variant="cta" size="lg">
              Start Booking
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
