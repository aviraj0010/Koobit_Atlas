"use client"

import { useState, useEffect } from "react"

export default function BudgetStep({ formData, updateFormData, nextStep, prevStep }) {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const budgets = [
    { value: "Budget", emoji: "💰", description: "Keep costs low, great value" },
    { value: "Mid-range", emoji: "💳", description: "Comfortable without breaking bank" },
    { value: "Luxury", emoji: "💎", description: "Premium experiences, no limits" },
  ]

  const handleSelect = (budget) => {
    updateFormData("budget", budget)
    setTimeout(() => nextStep(), 300)
  }

  return (
    <div
      className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-bounce">💸</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">What's your budget?</h1>
          <p className="text-xl text-white/80">Choose your spending comfort level</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {budgets.map((budget) => (
            <button
              key={budget.value}
              onClick={() => handleSelect(budget.value)}
              className={`p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${
                formData.budget === budget.value
                  ? "bg-white text-purple-600 shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <div className="text-5xl mb-4">{budget.emoji}</div>
              <h3 className="text-2xl font-semibold mb-3">{budget.value}</h3>
              <p className="text-sm opacity-80">{budget.description}</p>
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
