"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { User, Ticket, Settings, LogOut, Home } from "lucide-react"

export function DashboardSidebar() {
  const pathname = usePathname()

  const navigation = [
    { href: "/dashboard", label: "Overview", icon: Home },
    { href: "/dashboard/bookings", label: "My Bookings", icon: Ticket },
    { href: "/dashboard/profile", label: "Profile Settings", icon: User },
    { href: "/dashboard/settings", label: "Account Settings", icon: Settings },
  ]

  return (
    <div className="bg-sidebar text-sidebar-foreground">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-sidebar-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">FV</span>
          </div>
          <span className="font-bold">FrostrumVyrk</span>
        </Link>
      </div>

      <nav className="space-y-2 px-3">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/20"
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-sidebar-border">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-sidebar-accent/20 transition">
          <LogOut size={20} />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  )
}
