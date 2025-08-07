"use client"

import { useState, useEffect } from "react"

export default function CountryStep({ formData, updateFormData, nextStep }) {
  const [country, setCountry] = useState(formData.country || "")
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const handleNext = () => {
    if (country.trim()) {
      updateFormData("country", country.trim())
      nextStep()
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && country.trim()) {
      handleNext()
    }
  }

  return (
    <div
      className={`max-w-2xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-bounce">🌍</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Where do you want to go?</h1>
          <p className="text-xl text-white/80">Let's start your amazing journey by choosing your destination country</p>
        </div>

        <div className="space-y-6">
          <div className="relative">
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter country name..."
              className="w-full px-6 py-4 text-xl rounded-2xl border-0 bg-white/20 backdrop-blur-sm text-white placeholder-white/60 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300"
              autoFocus
            />
          </div>

          <button
            onClick={handleNext}
            disabled={!country.trim()}
            className={`w-full py-4 px-8 rounded-2xl text-xl font-semibold transition-all duration-300 ${
              country.trim()
                ? "bg-white text-purple-600 hover:bg-white/90 hover:scale-105 shadow-lg"
                : "bg-white/20 text-white/50 cursor-not-allowed"
            }`}
          >
            {country.trim() ? "Let's Go! 🚀" : "Enter a country to continue"}
          </button>
        </div>

        <div className="mt-8 text-white/60">
          <p className="text-sm">Popular destinations: Japan, Italy, Thailand, France, USA</p>
        </div>
      </div>
    </div>
  )
}
