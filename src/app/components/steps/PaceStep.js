"use client"

import { useState, useEffect } from "react"

export default function PaceStep({ formData, updateFormData, nextStep, prevStep }) {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const paces = [
    { value: "Slow", emoji: "🐌", description: "Take it easy, lots of rest time" },
    { value: "Balanced", emoji: "⚖️", description: "Perfect mix of activities and relaxation" },
    { value: "Fast", emoji: "🏃‍♂️", description: "Pack in as much as possible" },
  ]

  const handleSelect = (pace) => {
    updateFormData("preferred_pace", pace)
    setTimeout(() => nextStep(), 300)
  }

  return (
    <div
      className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-pulse">⏰</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">What's your preferred pace?</h1>
          <p className="text-xl text-white/80">How would you like to spend your time during the trip?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {paces.map((pace) => (
            <button
              key={pace.value}
              onClick={() => handleSelect(pace.value)}
              className={`p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${
                formData.preferred_pace === pace.value
                  ? "bg-white text-purple-600 shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <div className="text-5xl mb-4">{pace.emoji}</div>
              <h3 className="text-2xl font-semibold mb-3">{pace.value}</h3>
              <p className="text-sm opacity-80">{pace.description}</p>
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
