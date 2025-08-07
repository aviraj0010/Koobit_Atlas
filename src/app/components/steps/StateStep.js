"use client"

import { useState, useEffect } from "react"

export default function StateStep({ formData, updateFormData, nextStep, prevStep }) {
  const [state, setState] = useState(formData.state || "")
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const handleNext = () => {
    if (state.trim()) {
      updateFormData("state", state.trim())
      nextStep()
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && state.trim()) {
      handleNext()
    }
  }

  return (
    <div
      className={`max-w-2xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-pulse">🗺️</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Which state or region?</h1>
          <p className="text-xl text-white/80">
            Tell us the specific state or region in <span className="font-semibold">{formData.country}</span>
          </p>
        </div>

        <div className="space-y-6">
          <div className="relative">
            <input
              type="text"
              value={state}
              onChange={(e) => setState(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter state or region..."
              className="w-full px-6 py-4 text-xl rounded-2xl border-0 bg-white/20 backdrop-blur-sm text-white placeholder-white/60 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300"
              autoFocus
            />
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
              disabled={!state.trim()}
              className={`flex-1 py-4 px-8 rounded-2xl text-xl font-semibold transition-all duration-300 ${
                state.trim()
                  ? "bg-white text-purple-600 hover:bg-white/90 hover:scale-105 shadow-lg"
                  : "bg-white/20 text-white/50 cursor-not-allowed"
              }`}
            >
              Continue →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
