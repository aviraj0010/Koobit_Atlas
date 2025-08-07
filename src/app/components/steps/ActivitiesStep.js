"use client"

import { useState, useEffect } from "react"

export default function ActivitiesStep({ formData, updateFormData, nextStep, prevStep }) {
  const [selectedActivities, setSelectedActivities] = useState(formData.activity_interests || [])
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const activities = [
    { value: "Adventure Sports", emoji: "🏄‍♂️" },
    { value: "Museums", emoji: "🏛️" },
    { value: "Food Tours", emoji: "🍜" },
    { value: "Shopping", emoji: "🛍️" },
    { value: "Nightlife", emoji: "🌃" },
    { value: "Nature Walks", emoji: "🥾" },
    { value: "Photography", emoji: "📸" },
    { value: "Local Markets", emoji: "🏪" },
    { value: "Festivals", emoji: "🎭" },
    { value: "Spa & Wellness", emoji: "💆‍♀️" },
    { value: "Water Sports", emoji: "🏊‍♂️" },
    { value: "Art Galleries", emoji: "🎨" },
  ]

  const toggleActivity = (activity) => {
    const newSelection = selectedActivities.includes(activity)
      ? selectedActivities.filter((item) => item !== activity)
      : [...selectedActivities, activity]

    setSelectedActivities(newSelection)
    updateFormData("activity_interests", newSelection)
  }

  const handleNext = () => {
    nextStep()
  }

  return (
    <div
      className={`max-w-5xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-bounce">🎯</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">What activities interest you?</h1>
          <p className="text-xl text-white/80">Select all that appeal to you (optional)</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {activities.map((activity) => (
            <button
              key={activity.value}
              onClick={() => toggleActivity(activity.value)}
              className={`p-4 rounded-2xl transition-all duration-300 hover:scale-105 ${
                selectedActivities.includes(activity.value)
                  ? "bg-white text-purple-600 shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <div className="text-3xl mb-2">{activity.emoji}</div>
              <h3 className="text-sm font-semibold">{activity.value}</h3>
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
