"use client"

import { useState, useEffect } from "react"
import {
  Sparkles,
  Frown,
  MapPin,
  Sunrise,
  Sun,
  Sunset,
  Lightbulb,
  Camera,
  CloudSun,
  Megaphone,
  Wallet,
  NotebookPen,
  Download,
  Share2,
  RotateCcw,
  CalendarDays,
} from "lucide-react"

export default function ResultStep({ itinerary, restart }) {
  const [animate, setAnimate] = useState(false)
  const [activeDay, setActiveDay] = useState(0)

  useEffect(() => {
    setAnimate(true)
  }, [])

  // Error handling for API response
  if (itinerary?.error) {
    return (
      <div
        className={`max-w-2xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="mb-8">
            <Frown className="w-24 h-24 text-white mx-auto mb-4 animate-bounce" />
            <h1 className="text-4xl font-bold text-white mb-4">Oops! Something went wrong</h1>
            <p className="text-xl text-white/80 mb-8">{itinerary.error}</p>
            <button
              onClick={restart}
              className="py-4 px-8 rounded-2xl text-xl font-semibold bg-white text-purple-600 hover:bg-white/90 hover:scale-105 shadow-lg transition-all duration-300"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  
  let parsedItinerary
  try {
    parsedItinerary = typeof itinerary === "string" ? JSON.parse(itinerary) : itinerary
  } catch (error) {
    parsedItinerary = { error: "Failed to parse itinerary data" }
  }

  // Error handling for parsing
  if (parsedItinerary?.error) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl">
          <Frown className="w-24 h-24 text-white mx-auto mb-4 animate-bounce" />
          <h1 className="text-4xl font-bold text-white mb-4">Something went wrong</h1>
          <p className="text-xl text-white/80 mb-8">{parsedItinerary.error}</p>
          <button
            onClick={restart}
            className="py-4 px-8 rounded-2xl text-xl font-semibold bg-white text-purple-600 hover:bg-white/90 hover:scale-105 shadow-lg transition-all duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  const { itinerary: days, weather_considerations, local_events, budget_summary, notes } = parsedItinerary

  return (
    <div
      className={`max-w-6xl mx-auto transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      
      <div className="text-center mb-8">
        <Sparkles className="w-24 h-24 text-white mx-auto mb-4 animate-pulse" />
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Your Perfect Itinerary is Ready!</h1>
        <p className="text-xl text-white/80">Here's your personalized travel plan</p>
      </div>

      {/* Day Navigation */}
      {days && days.length > 0 && (
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-4 mb-6 overflow-x-auto scrollbar-hide">
          <div className="flex flex-nowrap gap-3 justify-center">
            {days.map((day, index) => (
              <button
                key={index}
                onClick={() => setActiveDay(index)}
                className={`flex-shrink-0 px-5 py-3 rounded-full text-lg font-semibold transition-all duration-300 flex items-center gap-2 ${
                  activeDay === index
                    ? "bg-white text-purple-600 shadow-lg"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                <CalendarDays className="w-5 h-5" /> Day {day.day}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Active Day Content */}
      {days && days[activeDay] && (
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 mb-6 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{days[activeDay].title}</h2>
            <p className="text-xl text-white/80 flex items-center justify-center gap-2">
              <MapPin className="w-6 h-6 text-red-300" /> {days[activeDay].location}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30 shadow-inner">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Sunrise className="w-6 h-6 text-yellow-300" /> Morning
              </h3>
              <ul className="space-y-3">
                {days[activeDay].morning?.map((activity, index) => (
                  <li key={index} className="text-white/90 flex items-start gap-2">
                    <span className="text-yellow-300 mt-1">•</span>
                    {activity}
                  </li>
                ))}
              </ul>
            </div>

            
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30 shadow-inner">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Sun className="w-6 h-6 text-orange-300" /> Afternoon
              </h3>
              <ul className="space-y-3">
                {days[activeDay].afternoon?.map((activity, index) => (
                  <li key={index} className="text-white/90 flex items-start gap-2">
                    <span className="text-orange-300 mt-1">•</span>
                    {activity}
                  </li>
                ))}
              </ul>
            </div>

            
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30 shadow-inner">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Sunset className="w-6 h-6 text-purple-300" /> Evening
              </h3>
              <ul className="space-y-3">
                {days[activeDay].evening?.map((activity, index) => (
                  <li key={index} className="text-white/90 flex items-start gap-2">
                    <span className="text-purple-300 mt-1">•</span>
                    {activity}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Travel Tips & Photo Spots */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {days[activeDay].travel_tips && days[activeDay].travel_tips.length > 0 && (
              <div className="bg-blue-500/20 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/30 shadow-inner">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Lightbulb className="w-6 h-6 text-blue-300" /> Travel Tips
                </h3>
                <ul className="space-y-2">
                  {days[activeDay].travel_tips.map((tip, index) => (
                    <li key={index} className="text-white/90 flex items-start gap-2">
                      <span className="text-blue-300 mt-1">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {days[activeDay].photo_spots && days[activeDay].photo_spots.length > 0 && (
              <div className="bg-pink-500/20 backdrop-blur-sm rounded-2xl p-6 border border-pink-500/30 shadow-inner">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Camera className="w-6 h-6 text-pink-300" /> Photo Spots
                </h3>
                <ul className="space-y-2">
                  {days[activeDay].photo_spots.map((spot, index) => (
                    <li key={index} className="text-white/90 flex items-start gap-2">
                      <span className="text-pink-300 mt-1">•</span>
                      {spot}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Weather & Events */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl">
          {weather_considerations && (
            <div className="mb-6 pb-6 border-b border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <CloudSun className="w-7 h-7 text-blue-300" /> Weather Considerations
              </h3>
              <p className="text-white/90 leading-relaxed">{weather_considerations}</p>
            </div>
          )}

          {local_events && (
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Megaphone className="w-7 h-7 text-green-300" /> Local Events
              </h3>
              <p className="text-white/90 leading-relaxed">{local_events}</p>
            </div>
          )}
        </div>

        
        {budget_summary && (
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Wallet className="w-7 h-7 text-yellow-300" /> Budget Summary
            </h3>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-4 text-center">
              <p className="text-white/80 text-sm">Estimated Total</p>
              <p className="text-4xl font-bold text-white">{budget_summary.estimated_total}</p>
            </div>

            {budget_summary.per_day_breakdown && (
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-white mb-3">Daily Breakdown:</h4>
                {Object.entries(budget_summary.per_day_breakdown).map(([category, amount]) => (
                  <div key={category} className="flex justify-between items-center bg-white/10 rounded-xl p-3">
                    <span className="text-white/90 capitalize">{category.replace("_", " ")}</span>
                    <span className="text-white font-semibold">{amount}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      
      {notes && (
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 mb-8 shadow-2xl">
          <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <NotebookPen className="w-7 h-7 text-orange-300" /> Special Notes
          </h3>
          <p className="text-white/90 leading-relaxed">{notes}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={() => {
            const element = document.createElement("a")
            const file = new Blob([JSON.stringify(parsedItinerary, null, 2)], {
              type: "application/json",
            })
            element.href = URL.createObjectURL(file)
            element.download = "my-travel-itinerary.json"
            document.body.appendChild(element)
            element.click()
            document.body.removeChild(element)
          }}
          className="py-4 px-8 rounded-2xl text-xl font-semibold bg-green-500 text-white hover:bg-green-600 hover:scale-105 shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
        >
          <Download className="w-6 h-6" /> Download Itinerary
        </button>
        <button
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: "My Travel Itinerary",
                text: "Check out my amazing travel itinerary!",
                url: window.location.href,
              })
            } else {
              alert("Web Share API is not supported in your browser.")
            }
          }}
          className="py-4 px-8 rounded-2xl text-xl font-semibold bg-blue-500 text-white hover:bg-blue-600 hover:scale-105 shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
        >
          <Share2 className="w-6 h-6" /> Share Itinerary
        </button>
        <button
          onClick={restart}
          className="py-4 px-8 rounded-2xl text-xl font-semibold bg-white text-purple-600 hover:bg-white/90 hover:scale-105 shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-6 h-6" /> Plan Another Trip
        </button>
      </div>
    </div>
  )
}
