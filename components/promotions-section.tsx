"use client"

import { promotions } from "@/lib/promotions-data"

export function PromotionsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">Exclusive Offers & Promotions</h2>
          <p className="text-lg text-slate-300">
            Limited-time deals designed to make premium travel accessible. Book now, travel later.
          </p>
        </div>

        {/* Featured Promotion (Large) */}
        {promotions.find((p) => p.highlight) && (
          <div className="mb-12 relative overflow-hidden rounded-xl bg-gradient-to-r from-orange-500/20 to-blue-500/20 border border-orange-500/30 p-8 sm:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,140,0,0.1),transparent_50%)]"></div>
            <div className="relative z-10">
              <div className="inline-block mb-4">
                <span className="px-4 py-1 bg-orange-500/30 text-orange-200 font-bold rounded-full text-sm">
                  FLASH DEAL
                </span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-3 max-w-2xl">
                {promotions.find((p) => p.highlight).title}
              </h3>
              <p className="text-lg text-slate-300 mb-6 max-w-3xl">{promotions.find((p) => p.highlight).description}</p>
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="space-y-2">
                  <p className="text-sm text-slate-400">Use Code:</p>
                  <code className="text-2xl font-bold text-orange-300 bg-slate-900/50 px-4 py-2 rounded border border-orange-500/30">
                    {promotions.find((p) => p.highlight).code}
                  </code>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-slate-400">Save Up To:</p>
                  <p className="text-3xl font-bold text-orange-300">{promotions.find((p) => p.highlight).discount}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Promo Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promotions
            .filter((p) => !p.highlight)
            .map((promo) => (
              <div
                key={promo.id}
                className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-blue-500/50 rounded-lg p-6 transition-all duration-300 group cursor-pointer"
              >
                <div className="mb-4">
                  <span className="text-xs font-semibold text-blue-400 uppercase">{promo.discount}</span>
                </div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {promo.title}
                </h4>
                <p className="text-sm text-slate-300 mb-4">{promo.description}</p>
                <div className="space-y-3 pt-4 border-t border-slate-700">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Code:</p>
                    <code className="text-lg font-mono font-bold text-orange-300">{promo.code}</code>
                  </div>
                  <p className="text-xs text-slate-400">Valid until {promo.validUntil}</p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}
