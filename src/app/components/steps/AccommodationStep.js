"use client"

import { useState, useEffect } from "react"

export default function AccommodationStep({ formData, updateFormData, nextStep, prevStep }) {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const accommodations = [
    { value: "Hostel", emoji: "🏠", description: "Budget-friendly, social atmosphere" },
    { value: "Budget Hotel", emoji: "🏨", description: "Basic comfort, good value" },
    { value: "Mid-range Hotel", emoji: "🏩", description: "Comfortable rooms, good amenities" },
    { value: "Luxury Hotel", emoji: "🏰", description: "Premium service, top facilities" },
    { value: "Airbnb", emoji: "🏡", description: "Local homes, unique experiences" },
    { value: "Resort", emoji: "🏖️", description: "All-inclusive, vacation vibes" },
  ]

  const handleSelect = (accommodation) => {
    updateFormData("accommodation", accommodation)
    setTimeout(() => nextStep(), 300)
  }

  return (
    <div
      className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-pulse">🛏️</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Where will you stay?</h1>
          <p className="text-xl text-white/80">Choose your preferred accommodation type</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {accommodations.map((accommodation) => (
            <button
              key={accommodation.value}
              onClick={() => handleSelect(accommodation.value)}
              className={`p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                formData.accommodation === accommodation.value
                  ? "bg-white text-purple-600 shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <div className="text-4xl mb-3">{accommodation.emoji}</div>
              <h3 className="text-lg font-semibold mb-2">{accommodation.value}</h3>
              <p className="text-sm opacity-80">{accommodation.description}</p>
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
