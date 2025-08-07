"use client"

import { useState, useEffect } from "react"

export default function ClimateStep({ formData, updateFormData, nextStep, prevStep }) {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const climates = [
    { value: "No Preference", emoji: "🌍", description: "Any weather is fine" },
    { value: "Warm & Sunny", emoji: "☀️", description: "Beach weather, hot climate" },
    { value: "Cool & Mild", emoji: "🌤️", description: "Pleasant temperatures" },
    { value: "Cold & Snowy", emoji: "❄️", description: "Winter wonderland" },
    { value: "Tropical", emoji: "🌴", description: "Humid, lush environments" },
  ]

  const handleSelect = (climate) => {
    updateFormData("climate_preference", climate)
    setTimeout(() => nextStep(), 300)
  }

  return (
    <div
      className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-pulse">🌡️</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">What's your ideal climate?</h1>
          <p className="text-xl text-white/80">Choose your preferred weather conditions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {climates.map((climate) => (
            <button
              key={climate.value}
              onClick={() => handleSelect(climate.value)}
              className={`p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                formData.climate_preference === climate.value
                  ? "bg-white text-purple-600 shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <div className="text-4xl mb-3">{climate.emoji}</div>
              <h3 className="text-xl font-semibold mb-2">{climate.value}</h3>
              <p className="text-sm opacity-80">{climate.description}</p>
            </button>
          ))}
        </div>

        <button
          onClick={prevStep}
          className="py-4 px-8 rounded-2xl text-xl font-semibold bg-white/20 text-white hover:bg-white/30 transition-all duration-300"
        >
          ← Back
        </button>
      </div>
    </div>
  )
}
