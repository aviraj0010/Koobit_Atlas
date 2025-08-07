"use client"

import { useState, useEffect } from "react"

export default function FoodStep({ formData, updateFormData, nextStep, prevStep }) {
  const [selectedFoods, setSelectedFoods] = useState(formData.food_preferences || [])
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const foods = [
    { value: "Local Cuisine", emoji: "🍲" },
    { value: "Street Food", emoji: "🌮" },
    { value: "Fine Dining", emoji: "🍽️" },
    { value: "Vegetarian", emoji: "🥗" },
    { value: "Vegan", emoji: "🌱" },
    { value: "Seafood", emoji: "🦞" },
    { value: "Fast Food", emoji: "🍔" },
    { value: "Desserts", emoji: "🍰" },
    { value: "Coffee Culture", emoji: "☕" },
    { value: "Wine Tasting", emoji: "🍷" },
    { value: "Food Markets", emoji: "🏪" },
  ]

  const toggleFood = (food) => {
    const newSelection = selectedFoods.includes(food)
      ? selectedFoods.filter((item) => item !== food)
      : [...selectedFoods, food]

    setSelectedFoods(newSelection)
    updateFormData("food_preferences", newSelection)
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
          <div className="text-6xl mb-4 animate-pulse">🍴</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">What's your food style?</h1>
          <p className="text-xl text-white/80">Select your food preferences (optional)</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {foods.map((food) => (
            <button
              key={food.value}
              onClick={() => toggleFood(food.value)}
              className={`p-4 rounded-2xl transition-all duration-300 hover:scale-105 ${
                selectedFoods.includes(food.value)
                  ? "bg-white text-purple-600 shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <div className="text-3xl mb-2">{food.emoji}</div>
              <h3 className="text-sm font-semibold">{food.value}</h3>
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
