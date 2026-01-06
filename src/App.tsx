import React, { useEffect, useState } from 'react'

const App = () => {
  const [timer, setTimer] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [laps, setLaps] = useState<number[]>([])

  useEffect(()=>{

    if(!isRunning) return

    const intervalId = setInterval(()=>{
      setTimer(prev => prev + 100)
    }, 100)

    return()=>{ clearInterval(intervalId) }
  }, [isRunning])

  const newLap = () => {
    setLaps(prev => [...prev, timer])
  }

  const reset = () => {
    setTimer(0)
    setLaps([])
    setIsRunning(false)
  }

  const formatTime = (time:number) => {
    let millisec = time % 1000
    let sec = Math.floor(time / 1000)
    let min = Math.floor(sec / 60)
    sec = sec % 60

    const secStr = sec.toString().padStart(2, "0")
    const millisecStr = millisec.toString().padStart(3, "0")


    return `${min}:${secStr}:${millisecStr}`
  }

  return (
    <div>
      {formatTime(timer)}
      <button onClick={()=>setIsRunning(prev => !prev)}>{isRunning ? "🫷" : "🏃‍♀️"}
      </button>
      <button onClick={newLap}>
        ⏱️
      </button>
      <button>
        💥
      </button>
      <ol>
        {laps.map((lapTime, idx) => <li>
          {formatTime( idx > 0 ? lapTime - laps[idx - 1] : lapTime)}({formatTime(lapTime)})
        </li>)}
      </ol>
    </div>
  )
}

export default App