import { useState } from "react"
import "./MoodCheckin.css"
import { GiH2O } from "react-icons/gi"

export function MoodCheckin() {
  const moods = ["🙂", "😆", "😔", "🤒", "😴"]
  const labels = ["okay", "happy", "sad", "sick", "tired"]
  const [selected, setSelected] = useState(null)

  return (
    <div className="p-1 py-2 flex flex-col justify-center items-center bg-indigo-300 h-38.5">
      <div className="mood-circle">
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
              style={{
                position: "absolute",
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {emoji}
            </div>
          )
        })}
      </div>

      {/* single label below the whole circle */}
      <h2 className="mood-label">
        {selected !== null ? labels[selected] : "how do you feel?"}
      </h2>
    </div>
  )
}