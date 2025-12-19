"use client"

import { useState } from "react"
import ChatModal from "./chat-modal"
import { MessageCircle } from "lucide-react"

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-40 w-14 h-14 bg-accent text-accent-foreground rounded-full shadow-2xl hover:shadow-accent/50 transition-all duration-300 hover:scale-110 animate-pulse-soft flex items-center justify-center group"
        aria-label="Open chat support"
      >
        <MessageCircle className="w-6 h-6 group-hover:scale-125 transition-transform" />
        <span className="absolute -top-2 -right-2 w-3 h-3 bg-accent rounded-full animate-pulse"></span>
      </button>

      {/* Chat Modal */}
      {isOpen && <ChatModal onClose={() => setIsOpen(false)} />}
    </>
  )
}
