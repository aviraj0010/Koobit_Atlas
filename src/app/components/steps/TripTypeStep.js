"use client"

import { useState, useEffect } from "react"

export default function TripTypeStep({ formData, updateFormData, nextStep, prevStep }) {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const tripTypes = [
    { value: "Adventure", emoji: "🏔️", description: "Thrilling experiences and outdoor activities" },
    { value: "Cultural", emoji: "🏛️", description: "Museums, history, and local traditions" },
    { value: "Relaxation", emoji: "🏖️", description: "Peaceful and rejuvenating experiences" },
    { value: "Business", emoji: "💼", description: "Work-related travel with some leisure" },
    { value: "Family", emoji: "👨‍👩‍👧‍👦", description: "Fun activities for all family members" },
    { value: "Romantic", emoji: "💕", description: "Intimate and romantic experiences" },
  ]

  const handleSelect = (tripType) => {
    updateFormData("trip_type", tripType)
    setTimeout(() => nextStep(), 300)
  }

  return (
    <div
      className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-pulse">✨</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">What type of trip is this?</h1>
          <p className="text-xl text-white/80">Choose the style that best describes your ideal journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {tripTypes.map((type) => (
            <button
              key={type.value}
              onClick={() => handleSelect(type.value)}
              className={`p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                formData.trip_type === type.value
                  ? "bg-white text-purple-600 shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <div className="text-4xl mb-3">{type.emoji}</div>
              <h3 className="text-xl font-semibold mb-2">{type.value}</h3>
              <p className="text-sm opacity-80">{type.description}</p>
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
