import { useState, useEffect } from 'react'
import './App2.css'

function App2() {
  // useState stores the current time as a Date object.
  // We start it with "new Date()" so it shows the real
  // current time immediately, even before the timer ticks.
  const [currentTime, setCurrentTime] = useState(new Date())

  // useEffect sets up a timer that runs once when the
  // component mounts (empty dependency array []).
  useEffect(() => {
    // setInterval runs this function every 1000ms (1 second),
    // updating the state with a fresh Date object each time.
    const intervalId = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    // Cleanup function: runs when the component unmounts.
    // This stops the timer so it doesn't keep running in the
    // background after the clock is no longer on screen.
    return () => clearInterval(intervalId)
  }, [])

  // Small helper to add a leading zero (e.g. 7 -> "07")
  const padNumber = (num) => num.toString().padStart(2, '0')

  const hours = padNumber(currentTime.getHours())
  const minutes = padNumber(currentTime.getMinutes())
  const seconds = padNumber(currentTime.getSeconds())

  return (
    <div className="app2">
      <h2>App 2: Digital Clock</h2>
      <p className="app2-subtitle">Practicing useState and useEffect</p>

      <div className="clock-card">
        <p className="clock-display">
          {hours}:{minutes}:{seconds}
        </p>
      </div>
    </div>
  )
}

export default App2