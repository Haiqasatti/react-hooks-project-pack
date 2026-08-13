import { useState, useEffect, useRef } from 'react'
import './App1.css'

function App1() {
  const [count, setCount] = useState(0)

  const increment = () => setCount((prev) => prev + 1)
  const decrement = () => setCount((prev) => prev - 1)
  const resetCount = () => setCount(0)

  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [isRunning])

  const startStopwatch = () => setIsRunning(true)
  const pauseStopwatch = () => setIsRunning(false)
  const resetStopwatch = () => {
    setIsRunning(false)
    setSeconds(0)
  }

  const nameInputRef = useRef(null)
  const focusNameInput = () => {
    nameInputRef.current.focus()
  }

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0')
    const secs = (totalSeconds % 60).toString().padStart(2, '0')
    return `${minutes}:${secs}`
  }

  return (
    <div className="app1">
      <h2>App 1: Counter & Stopwatch</h2>
      <p className="app1-subtitle">Practicing useState, useEffect, and useRef</p>

      <section className="card">
        <h3>Counter (useState)</h3>
        <p className="count-display">{count}</p>
        <div className="button-row">
          <button onClick={decrement}>− Decrement</button>
          <button onClick={resetCount}>Reset</button>
          <button onClick={increment}>+ Increment</button>
        </div>
      </section>

      <section className="card">
        <h3>Stopwatch (useEffect + useRef)</h3>
        <p className="count-display">{formatTime(seconds)}</p>
        <div className="button-row">
          <button onClick={startStopwatch} disabled={isRunning}>Start</button>
          <button onClick={pauseStopwatch} disabled={!isRunning}>Pause</button>
          <button onClick={resetStopwatch}>Reset</button>
        </div>
      </section>

      <section className="card">
        <h3>Bonus: useRef with the DOM</h3>
        <input ref={nameInputRef} type="text" placeholder="Click the button to focus me" />
        <div className="button-row">
          <button onClick={focusNameInput}>Focus Input</button>
        </div>
      </section>
    </div>
  )
}

export default App1