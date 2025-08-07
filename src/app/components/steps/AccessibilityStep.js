"use client"

import { useState, useEffect } from "react"

export default function AccessibilityStep({ formData, updateFormData, nextStep, prevStep }) {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const accessibilityOptions = [
    { value: "None", emoji: "✅", description: "No special requirements" },
    { value: "Wheelchair Access", emoji: "♿", description: "Wheelchair accessible venues" },
    { value: "Visual Impairment", emoji: "👁️", description: "Audio guides and tactile experiences" },
    { value: "Hearing Impairment", emoji: "👂", description: "Visual aids and sign language" },
    { value: "Mobility Issues", emoji: "🦽", description: "Limited walking, accessible transport" },
  ]

  const handleSelect = (accessibility) => {
    updateFormData("accessibility", accessibility)
    setTimeout(() => nextStep(), 300)
  }

  return (
    <div
      className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-bounce">🤝</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Any accessibility needs?</h1>
          <p className="text-xl text-white/80">Help us make your trip comfortable for everyone</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {accessibilityOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handleSelect(option.value)}
              className={`p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                formData.accessibility === option.value
                  ? "bg-white text-purple-600 shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <div className="text-4xl mb-3">{option.emoji}</div>
              <h3 className="text-xl font-semibold mb-2">{option.value}</h3>
              <p className="text-sm opacity-80">{option.description}</p>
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
