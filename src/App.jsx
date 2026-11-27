import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <main style={{ fontFamily: 'sans-serif', textAlign: 'center', marginTop: '4rem' }}>
      <h1>Hola desde AWS Amplify</h1>
      <p>Version 1</p>
      <button onClick={() => setCount(count + 1)}>Clicks: {count}</button>
    </main>
  )
}
