"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { CONTENT } from "@/lib/content"

interface Message {
  id: string
  type: "bot" | "user"
  text: string
  action?: string
  target?: string
}

export default function ChatModal({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      text: CONTENT.chatbot.greeting,
    },
    {
      id: "2",
      type: "bot",
      text: CONTENT.chatbot.initialMessage,
    },
  ])

  const handleQuickOption = (option: (typeof CONTENT.chatbot.quickOptions)[0]) => {
    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        type: "user",
        text: option.label,
      },
    ])

    // Add bot response with slight delay
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          type: "bot",
          text: option.response,
          action: option.action,
          target: option.target,
        },
      ])

      // Execute action
      if (option.action === "scroll" && option.target) {
        setTimeout(() => {
          const element = document.querySelector(option.target!)
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" })
            onClose()
          }
        }, 300)
      } else if (option.action === "navigate" && option.target) {
        window.location.href = option.target
      } else if (option.action === "contact" && option.target) {
        const element = document.querySelector(option.target)
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" })
          onClose()
        }
      }
    }, 500)
  }

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" onClick={onClose} aria-hidden="true"></div>

      {/* Modal */}
      <div className="fixed bottom-0 right-0 z-50 w-full sm:w-96 h-screen sm:h-auto sm:max-h-[600px] bg-background border border-border rounded-none sm:rounded-2xl sm:m-8 shadow-2xl flex flex-col animate-slide-up overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border bg-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-sm">
              FV
            </div>
            <div>
              <h3 className="font-serif font-semibold">{CONTENT.chatbot.title}</h3>
              <p className="text-xs text-muted-foreground">Vi vil svare umiddelbart</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-full transition-colors"
            aria-label="Close chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === "bot" ? "justify-start" : "justify-end"}`}>
              <div
                className={`max-w-xs px-4 py-3 rounded-lg ${
                  message.type === "bot"
                    ? "bg-secondary text-foreground rounded-bl-none"
                    : "bg-accent text-accent-foreground rounded-br-none"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Options */}
        <div className="border-t border-border p-6 space-y-2 bg-card max-h-80 overflow-y-auto">
          {CONTENT.chatbot.quickOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => handleQuickOption(option)}
              className="w-full text-left px-4 py-3 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-300 text-sm font-medium border border-border hover:border-accent"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
