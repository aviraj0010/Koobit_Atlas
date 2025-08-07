export async function POST(request) {
  try {
    const formData = await request.json()

    const response = await fetch("https://travel-itinerary-vfst.onrender.com/generate-itinerary", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.text()

    return new Response(result, {
      status: 200,
      headers: {
        "Content-Type": "text/plain",
      },
    })
  } catch (error) {
    console.error("Error generating itinerary:", error)
    return new Response(JSON.stringify({ error: "Failed to generate itinerary. Please try again." }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    })
  }
}
