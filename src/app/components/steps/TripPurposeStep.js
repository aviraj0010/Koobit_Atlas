"use client"

import { useState, useEffect } from "react"

export default function TripPurposeStep({ formData, updateFormData, nextStep, prevStep }) {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const purposes = [
    { value: "Vacation", emoji: "🏝️", description: "Pure leisure and fun" },
    { value: "Honeymoon", emoji: "💒", description: "Romantic getaway for couples" },
    { value: "Business", emoji: "🤝", description: "Work meetings and conferences" },
    { value: "Education", emoji: "📚", description: "Learning and skill development" },
    { value: "Medical", emoji: "🏥", description: "Health and wellness focused" },
    { value: "Spiritual", emoji: "🕉️", description: "Religious or spiritual journey" },
  ]

  const handleSelect = (purpose) => {
    updateFormData("trip_purpose", purpose)
    setTimeout(() => nextStep(), 300)
  }

  return (
    <div
      className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-bounce">🎯</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">What's the purpose?</h1>
          <p className="text-xl text-white/80">Help us understand the main reason for your trip</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {purposes.map((purpose) => (
            <button
              key={purpose.value}
              onClick={() => handleSelect(purpose.value)}
              className={`p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                formData.trip_purpose === purpose.value
                  ? "bg-white text-purple-600 shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <div className="text-4xl mb-3">{purpose.emoji}</div>
              <h3 className="text-xl font-semibold mb-2">{purpose.value}</h3>
              <p className="text-sm opacity-80">{purpose.description}</p>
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
