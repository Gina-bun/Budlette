import { useState, useEffect } from "react"
import "./MoodCheckin.css"

export function MoodCheckin() {
  const moods = ["🙂", "😆", "😔", "🤒", "😴"]
  const labels = ["okay", "happy", "sad", "sick", "tired"]
  const [selected, setSelected] = useState(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <div className="p-1 py-2 flex flex-col justify-center items-center bg-indigo-300 h-38.5 md:h-63.5">
      <div className={isMobile ? "mood-circle" : "mood-row"}>
        {moods.map((emoji, index) => {
          const angle = (360 / moods.length) * index
          const radius = 40
          const x = radius * Math.cos((angle * Math.PI) / 180)
          const y = radius * Math.sin((angle * Math.PI) / 180)
          return (
            <div
              key={index}
              className={`mood ${selected === index ? "mood-selected" : ""}`}
              onClick={() => setSelected(index)}
              style={isMobile ? {
                position: "absolute",
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: "translate(-50%, -50%)",
              } : {}}
            >
              {emoji}
            </div>
          )
        })}
      </div>

      <h2 className="mood-label">
        {selected !== null ? labels[selected] : "how do you feel?"}
      </h2>
    </div>
  )
}