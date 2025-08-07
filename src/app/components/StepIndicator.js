export default function StepIndicator({ currentStep, totalSteps, steps }) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-2">
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            <span className="text-white font-semibold">
              Step {currentStep + 1} of {totalSteps}
            </span>
          </div>
        </div>
        <div className="hidden md:block bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
          <span className="text-white font-medium">{steps[currentStep]}</span>
        </div>
      </div>

      <div className="w-full bg-white/20 rounded-full h-2 mb-4">
        <div
          className="bg-white h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
        ></div>
      </div>
    </div>
  )
}
