import { useEffect, useState } from 'react'

function Header() {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <div class = "banner">
            <div class = "logo">
                N
            </div>
            <div>
                <h1> NETRA</h1>
                <p>ROBOT MISSION CONTROL</p>
            </div>
        </div>
        {/*Navigation Bar*/}
        <nav class = "navbar">
            <a href = "#">Dashboard</a>
            <a href = "#">Telemetry</a>
            <a href = "#">Fleet</a>
            <a href = "#">Alerts</a>
            
        </nav>
        {/*System-time*/}
        <div class = "System-time">
            <span class="online-dot"></span>
            <span>SYSTEM ONLINE</span>
            <strong id="clock">{time}</strong>
        </div>
        <div class = "Dispatch-button">
            <button>+DISPATCH MISSION</button>
        </div>
    </>
  )
}

export default Header