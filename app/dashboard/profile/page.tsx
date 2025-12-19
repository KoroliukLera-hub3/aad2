"use client"

import type React from "react"

import { useState } from "react"
import { User, Mail, Phone, Dessert as Passport } from "lucide-react"

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    first_name: "John",
    last_name: "Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    passport: "K12345678",
    date_of_birth: "1990-05-15",
  })

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, save to Supabase
    alert("Profile updated successfully!")
  }

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-foreground mb-8">Profile Settings</h1>

        <form onSubmit={handleSave} className="space-y-8">
          {/* Personal Information */}
          <div className="premium-card p-8">
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <User size={24} className="text-accent" />
              Personal Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                <input
                  type="text"
                  value={profile.first_name}
                  onChange={(e) => setProfile({ ...profile, first_name: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                <input
                  type="text"
                  value={profile.last_name}
                  onChange={(e) => setProfile({ ...profile, last_name: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                  <Mail size={16} />
                  Email
                </label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                  <Phone size={16} />
                  Phone
                </label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Date of Birth</label>
              <input
                type="date"
                value={profile.date_of_birth}
                onChange={(e) => setProfile({ ...profile, date_of_birth: e.target.value })}
                className="w-full px-4 py-3 bg-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>

          {/* Passport Information */}
          <div className="premium-card p-8">
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Passport size={24} className="text-accent" />
              Passport Information
            </h2>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Passport Number</label>
              <input
                type="text"
                value={profile.passport}
                onChange={(e) => setProfile({ ...profile, passport: e.target.value })}
                className="w-full px-4 py-3 bg-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <p className="text-xs text-muted-foreground mt-2">Required for international flights</p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:opacity-90 transition premium-button"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  )
}
