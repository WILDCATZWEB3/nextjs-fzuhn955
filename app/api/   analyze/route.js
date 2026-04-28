export async function POST(req) {
  const { username } = await req.json()

  try {
    // Fake but realistic estimation logic (replace later with real scraping)
    const followers = Math.floor(Math.random() * 50000) + 1000

    const engagementRate = Math.random() * 0.05 + 0.01
    const base = followers * engagementRate * 0.02

    const low = Math.floor(base)
    const high = Math.floor(base * 3)

    const score = (engagementRate * 100).toFixed(1)

    return Response.json({ low, high, score })

  } catch (e) {
    return Response.json({ error: 'failed' })
  }
}