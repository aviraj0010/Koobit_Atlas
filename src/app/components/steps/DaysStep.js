"use client"

import { useState, useEffect } from "react"

export default function DaysStep({ formData, updateFormData, nextStep, prevStep }) {
  const [days, setDays] = useState(formData.num_days || 1)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const handleNext = () => {
    updateFormData("num_days", days)
    nextStep()
  }

  const incrementDays = () => {
    if (days < 30) setDays(days + 1)
  }

  const decrementDays = () => {
    if (days > 1) setDays(days - 1)
  }

  return (
    <div
      className={`max-w-2xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-pulse">📅</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">How many days?</h1>
          <p className="text-xl text-white/80">Select the duration of your trip</p>
        </div>

        <div className="space-y-8">
          <div className="flex items-center justify-center space-x-6">
            <button
              onClick={decrementDays}
              className="w-16 h-16 rounded-full bg-white/20 text-white text-2xl font-bold hover:bg-white/30 transition-all duration-300 hover:scale-110"
            >
              -
            </button>

            <div className="bg-white/20 backdrop-blur-sm rounded-3xl px-8 py-6 min-w-[200px]">
              <div className="text-6xl font-bold text-white mb-2">{days}</div>
              <div className="text-xl text-white/80">{days === 1 ? "Day" : "Days"}</div>
            </div>

            <button
              onClick={incrementDays}
              className="w-16 h-16 rounded-full bg-white/20 text-white text-2xl font-bold hover:bg-white/30 transition-all duration-300 hover:scale-110"
            >
              +
            </button>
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
    </div>
  )
}
