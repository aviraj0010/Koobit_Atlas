"use client"

import { useState, useEffect } from "react"

export default function LoadingStep() {
  const [animate, setAnimate] = useState(false)
  const [currentMessage, setCurrentMessage] = useState(0)

  const messages = [
    "🤖 AI is analyzing your preferences...",
    "🗺️ Mapping out the perfect route...",
    "🏨 Finding the best accommodations...",
    "🍽️ Discovering amazing restaurants...",
    "🎯 Curating unique experiences...",
    "✨ Putting the finishing touches...",
  ]

  useEffect(() => {
    setAnimate(true)
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div
      className={`max-w-2xl mx-auto text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="text-8xl mb-6 animate-spin">🌟</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Creating Your Perfect Trip!</h1>
        </div>

        <div className="space-y-8">
          <div className="relative">
            <div className="w-full bg-white/20 rounded-full h-3">
              <div className="bg-gradient-to-r from-yellow-400 to-pink-500 h-3 rounded-full animate-pulse"></div>
            </div>
          </div>

          <div className="text-xl text-white/90 font-medium min-h-[60px] flex items-center justify-center">
            <span className="animate-fadeIn">{messages[currentMessage]}</span>
          </div>

          <div className="flex justify-center space-x-2">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-all duration-500 ${
                  i <= currentMessage ? "bg-white" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
