"use client"

import { useState } from "react"
import StepIndicator from "./components/StepIndicator"
import CountryStep from "./components/steps/CountryStep"
import StateStep from "./components/steps/StateStep"
import CitiesStep from "./components/steps/CitiesStep"
import TripTypeStep from "./components/steps/TripTypeStep"
import TripPurposeStep from "./components/steps/TripPurposeStep"
import PaceStep from "./components/steps/PaceStep"
import ImmersionStep from "./components/steps/ImmersionStep"
import DaysStep from "./components/steps/DaysStep"
import DateStep from "./components/steps/DateStep"
import GroupStep from "./components/steps/GroupStep"
import BudgetStep from "./components/steps/BudgetStep"
import AccommodationStep from "./components/steps/AccommodationStep"
import TransportStep from "./components/steps/TransportStep"
import LandscapesStep from "./components/steps/LandscapesStep"
import ActivitiesStep from "./components/steps/ActivitiesStep"
import FoodStep from "./components/steps/FoodStep"
import AccessibilityStep from "./components/steps/AccessibilityStep"
import ClimateStep from "./components/steps/ClimateStep"
import MustVisitStep from "./components/steps/MustVisitStep"
import NotesStep from "./components/steps/NotesStep"
import LoadingStep from "./components/steps/LoadingStep"
import ResultStep from "./components/steps/ResultStep"

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    country: "",
    state: "",
    cities: [],
    trip_type: "",
    trip_purpose: "",
    preferred_pace: "Balanced",
    immersion_level: "",
    num_days: 0,
    start_date: "2025-07-12",
    group_type: "",
    budget: "Mid-range",
    accommodation: "Mid-range Hotel",
    transport_mode: "Combination",
    landscapes: [],
    activity_interests: [],
    food_preferences: [],
    accessibility: "None",
    climate_preference: "No Preference",
    must_visit_spots: [],
    special_notes: "",
  })
  const [itinerary, setItinerary] = useState(null)
  const [loading, setLoading] = useState(false)

  const steps = [
    "Country",
    "State",
    "Cities",
    "Trip Type",
    "Purpose",
    "Pace",
    "Immersion",
    "Days",
    "Date",
    "Group",
    "Budget",
    "Stay",
    "Transport",
    "Landscapes",
    "Activities",
    "Food",
    "Access",
    "Climate",
    "Must Visit",
    "Notes",
  ]

  const updateFormData = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1)
    } else {
      generateItinerary()
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const generateItinerary = async () => {
    setLoading(true)
    setCurrentStep(steps.length) 

    try {
      const response = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()
      setItinerary(result)
      setCurrentStep(steps.length + 1) 
    } catch (error) {
      console.error("Error generating itinerary:", error)
      setItinerary({ error: "Failed to generate itinerary. Please try again." })
      setCurrentStep(steps.length + 1)
    } finally {
      setLoading(false)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <CountryStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} />
      case 1:
        return <StateStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
      case 2:
        return (
          <CitiesStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
        )
      case 3:
        return (
          <TripTypeStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
        )
      case 4:
        return (
          <TripPurposeStep
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )
      case 5:
        return <PaceStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
      case 6:
        return (
          <ImmersionStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
        )
      case 7:
        return <DaysStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
      case 8:
        return <DateStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
      case 9:
        return <GroupStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
      case 10:
        return (
          <BudgetStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
        )
      case 11:
        return (
          <AccommodationStep
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )
      case 12:
        return (
          <TransportStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
        )
      case 13:
        return (
          <LandscapesStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
        )
      case 14:
        return (
          <ActivitiesStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
        )
      case 15:
        return <FoodStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
      case 16:
        return (
          <AccessibilityStep
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )
      case 17:
        return (
          <ClimateStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
        )
      case 18:
        return (
          <MustVisitStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
        )
      case 19:
        return <NotesStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />
      case 20:
        return <LoadingStep />
      case 21:
        return (
          <ResultStep
            itinerary={itinerary}
            restart={() => {
              setCurrentStep(0)
              setItinerary(null)
            }}
          />
        )
      default:
        return <CountryStep formData={formData} updateFormData={updateFormData} nextStep={nextStep} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500">
      <div className="container mx-auto px-4 py-8">
        {currentStep < steps.length && (
          <StepIndicator currentStep={currentStep} totalSteps={steps.length} steps={steps} />
        )}
        <div className="mt-8">{renderStep()}</div>
      </div>
    </div>
  )
}
