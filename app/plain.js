'use client'
import { useState } from 'react'

export default function Home() {
  const [username, setUsername] = useState('')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  const analyze = async () => {
    if (!username) return
    setloading(true)

    const res = await fetch('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ username })
    })

    const result = await res.json()
    setData(result)
    setLoading(false)
  }

  return (
    <main style={{background:'#050505',color:'#0ff',minHeight:'100vh',padding:20,fontFamily:'monospace'}}>
      <h1>🐈 CATZ X Payout Analyzer</h1>

      <input
        placeholder='@username'
        value={username}
        onChange={(e)=>setUsername(e.target.value)}
        style={{padding:12,width:'100%',marginTop:10}}
      />

      <button onClick={analyze} style={{marginTop:10,padding:12,width:'100%'}}>
        {loading ? 'Analyzing...' : 'Analyze'}
      </button>

      {data && (
        <div style={{marginTop:20,background:'#111',padding:20}}>
          <h2>{username}</h2>
          <h1>${data.low} - ${data.high}</h1>
          <p>Score: {data.score}/10</p>
        </div>
      )}
    </main>
  )
}