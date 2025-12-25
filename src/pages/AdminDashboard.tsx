import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Car, 
  LayoutDashboard,
  Calendar, 
  MessageSquare, 
  Users,
  Settings, 
  LogOut,
  Menu,
  X,
  TrendingUp,
  DollarSign,
  Package,
  Clock
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
  { icon: Car, label: "Vehicles", href: "/admin/vehicles" },
  { icon: Calendar, label: "Bookings", href: "/admin/bookings" },
  { icon: MessageSquare, label: "Inquiries", href: "/admin/inquiries" },
  { icon: Users, label: "Customers", href: "/admin/customers" },
  { icon: Settings, label: "Settings", href: "/admin/settings" },
];

const stats = [
  { label: "Total Revenue", value: "$124,500", icon: DollarSign, change: "+12.5%" },
  { label: "Active Bookings", value: "48", icon: Calendar, change: "+8.2%" },
  { label: "Total Vehicles", value: "156", icon: Package, change: "+3.1%" },
  { label: "Pending Inquiries", value: "12", icon: MessageSquare, change: "-2.4%" },
];

const recentBookings = [
  { id: "#BK001", customer: "Sarah Johnson", car: "BMW 3 Series", date: "Dec 20, 2024", status: "confirmed" },
  { id: "#BK002", customer: "Michael Chen", car: "Tesla Model 3", date: "Dec 19, 2024", status: "pending" },
  { id: "#BK003", customer: "Emily Davis", car: "Mercedes C-Class", date: "Dec 18, 2024", status: "completed" },
  { id: "#BK004", customer: "James Wilson", car: "Porsche 911", date: "Dec 17, 2024", status: "cancelled" },
];

const statusColors = {
  confirmed: "bg-success text-white",
  pending: "bg-warning text-white",
  completed: "bg-accent text-accent-foreground",
  cancelled: "bg-destructive text-white",
};

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-secondary/30 flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 bg-hero text-hero-foreground transform transition-transform duration-300 lg:relative lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-hero-foreground/10">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                <Car className="w-6 h-6 text-accent-foreground" />
              </div>
              <span>DriveX Admin</span>
            </Link>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {sidebarLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                      location.pathname === link.href
                        ? "bg-accent text-accent-foreground"
                        : "text-hero-muted hover:bg-hero-foreground/10 hover:text-hero-foreground"
                    )}
                  >
                    <link.icon className="w-5 h-5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-hero-foreground/10">
            <Link to="/">
              <Button variant="heroOutline" className="w-full justify-start gap-3">
                <LogOut className="w-5 h-5" />
                Logout
              </Button>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 border-b border-border bg-card">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-secondary"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <span className="font-bold">Admin Dashboard</span>
          <div className="w-10" />
        </header>

        {/* Content */}
        <main className="flex-1 p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                  Dashboard Overview
                </h1>
                <p className="text-muted-foreground">
                  Welcome back! Here's what's happening today.
                </p>
              </div>
              <Button variant="accent">
                Add Vehicle
              </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="bg-card rounded-2xl border border-border p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-accent" />
                    </div>
                    <span
                      className={cn(
                        "text-sm font-medium flex items-center gap-1",
                        stat.change.startsWith("+")
                          ? "text-success"
                          : "text-destructive"
                      )}
                    >
                      <TrendingUp
                        className={cn(
                          "w-4 h-4",
                          stat.change.startsWith("-") && "rotate-180"
                        )}
                      />
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-foreground mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Recent Bookings Table */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-foreground">
                    Recent Bookings
                  </h2>
                  <Button variant="ghost" size="sm">
                    View All
                  </Button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-secondary/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Booking ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Vehicle
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {recentBookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-secondary/30 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">
                          {booking.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                          {booking.customer}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                          {booking.car}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 inline mr-1" />
                          {booking.date}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge
                            className={
                              statusColors[booking.status as keyof typeof statusColors]
                            }
                          >
                            {booking.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
