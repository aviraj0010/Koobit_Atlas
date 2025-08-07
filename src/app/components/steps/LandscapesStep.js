"use client"

import { useState, useEffect } from "react"

export default function LandscapesStep({ formData, updateFormData, nextStep, prevStep }) {
  const [selectedLandscapes, setSelectedLandscapes] = useState(formData.landscapes || [])
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const landscapes = [
    { value: "Mountains", emoji: "🏔️" },
    { value: "Beaches", emoji: "🏖️" },
    { value: "Forests", emoji: "🌲" },
    { value: "Deserts", emoji: "🏜️" },
    { value: "Lakes", emoji: "🏞️" },
    { value: "Cities", emoji: "🏙️" },
    { value: "Countryside", emoji: "🌾" },
    { value: "Islands", emoji: "🏝️" },
  ]

  const toggleLandscape = (landscape) => {
    const newSelection = selectedLandscapes.includes(landscape)
      ? selectedLandscapes.filter((item) => item !== landscape)
      : [...selectedLandscapes, landscape]

    setSelectedLandscapes(newSelection)
    updateFormData("landscapes", newSelection)
  }

  const handleNext = () => {
    nextStep()
  }

  return (
    <div
      className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-pulse">🌄</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">What landscapes appeal to you?</h1>
          <p className="text-xl text-white/80">Select all that interest you (optional)</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {landscapes.map((landscape) => (
            <button
              key={landscape.value}
              onClick={() => toggleLandscape(landscape.value)}
              className={`p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                selectedLandscapes.includes(landscape.value)
                  ? "bg-white text-purple-600 shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <div className="text-4xl mb-3">{landscape.emoji}</div>
              <h3 className="text-lg font-semibold">{landscape.value}</h3>
            </button>
          ))}
        </div>

        <div className="flex space-x-4">
          <button
            onClick={prevStep}
            className="flex-1 py-4 px-8 rounded-2xl text-xl font-semibold bg-white/20 text-white hover:bg-white/30 transition-all duration-300"
          >
            ← Back
          </button>
          <button
            onClick={handleNext}
            className="flex-1 py-4 px-8 rounded-2xl text-xl font-semibold bg-white text-purple-600 hover:bg-white/90 hover:scale-105 shadow-lg transition-all duration-300"
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  )
}
