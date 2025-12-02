import Card from "@/components/ui/Card";
import { getAllRooms } from "@/lib/data";

const CalendarIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const RevenueIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ChartIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const MoonIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const stats = [
  { label: "Total Bookings", value: "127", change: "+12%", Icon: CalendarIcon },
  { label: "Revenue", value: "€15,420", change: "+8%", Icon: RevenueIcon },
  { label: "Occupancy Rate", value: "78%", change: "+5%", Icon: ChartIcon },
  { label: "Avg. Stay", value: "3.2 nights", change: "-2%", Icon: MoonIcon },
];

const recentBookings = [
  { id: 1, guest: "John Smith", room: "Ocean View Suite", checkIn: "2024-01-15", status: "Confirmed" },
  { id: 2, guest: "Sarah Johnson", room: "Garden Retreat", checkIn: "2024-01-16", status: "Pending" },
  { id: 3, guest: "Mike Brown", room: "Shared Dorm", checkIn: "2024-01-17", status: "Confirmed" },
  { id: 4, guest: "Emily Davis", room: "Family Suite", checkIn: "2024-01-18", status: "Confirmed" },
];

export default function AdminDashboard() {
  const rooms = getAllRooms();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-black">Dashboard</h1>
        <p className="text-black/70 mt-1">Welcome back! Here&apos;s what&apos;s happening.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} variant="balboa" hover={false} className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-black/70 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-black">{stat.value}</p>
                <p className={`text-sm mt-1 ${stat.change.startsWith("+") ? "text-green-600" : "text-red-600"}`}>
                  {stat.change} vs last month
                </p>
              </div>
              <span className="text-black/50"><stat.Icon /></span>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Bookings */}
      <Card variant="white" hover={false} className="border border-black/10 mb-8">
        <div className="p-6 border-b border-black/10">
          <h2 className="text-lg font-semibold text-black">Recent Bookings</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-balboa">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Guest</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Room</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Check-in</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              {recentBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-black/[0.02]">
                  <td className="px-6 py-4 text-sm text-black">{booking.guest}</td>
                  <td className="px-6 py-4 text-sm text-black/70">{booking.room}</td>
                  <td className="px-6 py-4 text-sm text-black/70">{booking.checkIn}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      booking.status === "Confirmed"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Room Availability */}
      <Card variant="white" hover={false} className="border border-black/10">
        <div className="p-6 border-b border-black/10">
          <h2 className="text-lg font-semibold text-black">Room Overview</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rooms.slice(0, 6).map((room) => (
              <div key={room.id} className="bg-balboa rounded-lg p-4">
                <h3 className="font-medium text-black mb-1">{room.name}</h3>
                <p className="text-sm text-black/70">€{room.price}/night</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-xs text-black/70">Available</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

