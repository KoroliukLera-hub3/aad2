"use client"

import { flightInsights } from "@/lib/flight-insights-data"

export function FlightInsightsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">Хаки Полётов и Инсайты</h2>
          <p className="text-lg text-slate-300 max-w-2xl">
            Экспертные знания от авиационных профессионалов. Узнайте, как работают авиакомпании и как максимально увеличить ценность вашего путешествия.
          </p>
        </div>

        {/* Insights Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {flightInsights.map((insight, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 hover:from-slate-800 hover:to-slate-800 border border-slate-700 hover:border-blue-500/50 rounded-lg p-8 transition-all duration-300 group"
            >
              <div className="mb-6 w-12 h-12 bg-gradient-to-br from-blue-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform">
                ✈
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                {insight.title}
              </h3>
              <p className="text-slate-300 leading-relaxed">{insight.content}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
            Join Flight Hacks Newsletter
          </button>
        </div>
      </div>
    </section>
  )
}
