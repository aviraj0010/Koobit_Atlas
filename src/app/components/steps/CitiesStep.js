"use client"

import { useState, useEffect } from "react"

export default function CitiesStep({ formData, updateFormData, nextStep, prevStep }) {
  const [cities, setCities] = useState(formData.cities || [])
  const [currentCity, setCurrentCity] = useState("")
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const addCity = () => {
    if (currentCity.trim() && !cities.includes(currentCity.trim())) {
      const newCities = [...cities, currentCity.trim()]
      setCities(newCities)
      updateFormData("cities", newCities)
      setCurrentCity("")
    }
  }

  const removeCity = (cityToRemove) => {
    const newCities = cities.filter((city) => city !== cityToRemove)
    setCities(newCities)
    updateFormData("cities", newCities)
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addCity()
    }
  }

  const handleNext = () => {
    if (cities.length > 0) {
      nextStep()
    }
  }

  return (
    <div
      className={`max-w-2xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-bounce">🏙️</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Which cities to explore?</h1>
          <p className="text-xl text-white/80">
            Add the cities you'd like to visit in <span className="font-semibold">{formData.state}</span>
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex space-x-2">
            <input
              type="text"
              value={currentCity}
              onChange={(e) => setCurrentCity(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter city name..."
              className="flex-1 px-6 py-4 text-xl rounded-2xl border-0 bg-white/20 backdrop-blur-sm text-white placeholder-white/60 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300"
            />
            <button
              onClick={addCity}
              disabled={!currentCity.trim()}
              className={`px-6 py-4 rounded-2xl text-xl font-semibold transition-all duration-300 ${
                currentCity.trim()
                  ? "bg-white text-purple-600 hover:bg-white/90"
                  : "bg-white/20 text-white/50 cursor-not-allowed"
              }`}
            >
              Add
            </button>
          </div>

          {cities.length > 0 && (
            <div className="flex flex-wrap gap-3 justify-center">
              {cities.map((city, index) => (
                <div
                  key={index}
                  className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 flex items-center space-x-2 animate-fadeIn"
                >
                  <span className="text-white">{city}</span>
                  <button onClick={() => removeCity(city)} className="text-white/80 hover:text-white transition-colors">
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex space-x-4">
            <button
              onClick={prevStep}
              className="flex-1 py-4 px-8 rounded-2xl text-xl font-semibold bg-white/20 text-white hover:bg-white/30 transition-all duration-300"
            >
              ← Back
            </button>
            <button
              onClick={handleNext}
              disabled={cities.length === 0}
              className={`flex-1 py-4 px-8 rounded-2xl text-xl font-semibold transition-all duration-300 ${
                cities.length > 0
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
