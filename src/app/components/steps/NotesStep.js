"use client"

import { useState, useEffect } from "react"

export default function NotesStep({ formData, updateFormData, nextStep, prevStep }) {
  const [notes, setNotes] = useState(formData.special_notes || "")
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const handleNext = () => {
    updateFormData("special_notes", notes)
    nextStep()
  }

  return (
    <div
      className={`max-w-2xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-pulse">📝</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Any special notes?</h1>
          <p className="text-xl text-white/80">Share any additional preferences or requirements (optional)</p>
        </div>

        <div className="space-y-6">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tell us anything else that would help us create your perfect itinerary..."
            rows={6}
            className="w-full px-6 py-4 text-lg rounded-2xl border-0 bg-white/20 backdrop-blur-sm text-white placeholder-white/60 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300 resize-none"
          />

          <div className="flex space-x-4">
            <button
              onClick={prevStep}
              className="flex-1 py-4 px-8 rounded-2xl text-xl font-semibold bg-white/20 text-white hover:bg-white/30 transition-all duration-300"
            >
              ← Back
            </button>
            <button
              onClick={handleNext}
              className="flex-1 py-4 px-8 rounded-2xl text-xl font-semibold bg-gradient-to-r from-green-400 to-blue-500 text-white hover:from-green-500 hover:to-blue-600 hover:scale-105 shadow-lg transition-all duration-300"
            >
              Generate My Itinerary! ✨
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
