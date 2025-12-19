"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Instagram, Twitter, Linkedin, Youtube, Send } from "lucide-react"

export function Footer() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Logic for newsletter
    setEmail("")
  }

  return (
    <footer className="bg-primary text-primary-foreground relative overflow-hidden pt-24 pb-12">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          
          {/* Brand Area */}
          <div>
            <div className="flex items-center gap-6 mb-4">
              <Link href="/" className="flex items-center gap-4">
                <Image src="/images/logo.webp" alt="FrostrumVyrk" width={140} height={40} className="object-contain" />
              </Link>
            </div>

            <p className="text-xl text-primary-foreground/60 max-w-md leading-relaxed mb-6">
              Din inngangsport til ekstraordinære reiseopplevelser. Vi redefinerer flyreiser med transparens, luksus og omsorg.
            </p>

            <div className="mt-6">
                <p className="text-sm uppercase tracking-widest text-primary-foreground/40 mb-4">Abonner på vårt nyhetsbrev</p>
                <form onSubmit={handleSubmit} className="flex gap-0 border-b border-primary-foreground/20 max-w-md">
                    <input 
                        type="email" 
                        placeholder="E-postadresse" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-transparent py-4 w-full outline-none text-primary-foreground placeholder:text-primary-foreground/30"
                    />
                    <button type="submit" className="text-accent hover:text-white transition-colors">
                        <Send size={20} />
                    </button>
                </form>
            </div>
            <div className="mt-8">
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary-foreground/40 mb-3">Kontakt</h4>
              <address className="not-italic text-primary-foreground/80 text-sm space-y-2">
                <div>Strandgaten 10, 5013 Bergen</div>
                <div>
                  <a href="tel:+4741653103" className="hover:text-accent transition-colors">+47 416 53 103</a>
                </div>
                <div>
                  <a href="mailto:help@frostrumvyrk.com" className="hover:text-accent transition-colors">help@frostrumvyrk.com</a>
                </div>
              </address>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
            <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-primary-foreground/40 mb-6">Utforsk</h4>
                <ul className="space-y-4">
                  <li>
                    <Link href="/search" className="text-primary-foreground/80 hover:text-accent transition-colors flex items-center gap-2 group">
                      Søk
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                  <li>
                    <Link href="/travel-guides" className="text-primary-foreground/80 hover:text-accent transition-colors">Destinasjoner</Link>
                  </li>
                  <li>
                    <Link href="/travel-guides" className="text-primary-foreground/80 hover:text-accent transition-colors">Reiseguider</Link>
                  </li>
                  <li>
                    <Link href="/services" className="text-primary-foreground/80 hover:text-accent transition-colors">Spesialtilbud</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-primary-foreground/40 mb-6">Selskap</h4>
                <ul className="space-y-4">
                  <li><Link href="/about" className="text-primary-foreground/80 hover:text-accent transition-colors">Om oss</Link></li>
                  <li><Link href="/about#story" className="text-primary-foreground/80 hover:text-accent transition-colors">Vår historie</Link></li>
                  <li><Link href="/signup" className="text-primary-foreground/80 hover:text-accent transition-colors">Karriere</Link></li>
                  <li><Link href="/blog" className="text-primary-foreground/80 hover:text-accent transition-colors">Presse</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-primary-foreground/40 mb-6">Støtte & Juridisk</h4>
                <ul className="space-y-4">
                  <li><Link href="/faq" className="text-primary-foreground/80 hover:text-accent transition-colors">FAQ</Link></li>
                    <li><Link href="/contact" className="text-primary-foreground/80 hover:text-accent transition-colors">Kontakt oss</Link></li>
                    <li><Link href="/terms" className="text-primary-foreground/80 hover:text-accent transition-colors">Vilkår</Link></li>
                    <li><Link href="/policy" className="text-primary-foreground/80 hover:text-accent transition-colors">Personvern</Link></li>
                </ul>
              </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 pt-8 flex justify-center">
          <p className="text-sm text-primary-foreground/40">© 2025 FrostrumVyrk Inc. Alle rettigheter forbeholdt.</p>
        </div>
      </div>
    </footer>
  )
}