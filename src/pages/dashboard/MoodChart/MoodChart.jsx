import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { moodChartData } from "../../../data/mockData"


export function MoodChart(){

    return (
        <>
            <div className="p-2" style={{ width: "100%", minWidth: "200px"}}>
               <div className="-ml-10 p-2">
                 <ResponsiveContainer width="100%" height={160} minWidth={200}>
                    <LineChart data={moodChartData}>
                        <XAxis dataKey="day" tick={{fontSize: 11}}/>
                        <YAxis domain={[1,5]} tick={{fontSize: 11}}/>
                        <Tooltip/>
                        <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#7f77dd"
                        strokeWidth={2}
                        dot={{r: 4, fill: "#7f77dd"}}
                        activeDot={{r: 6}}
                        />
                    </LineChart>
                </ResponsiveContainer>
               </div>
            </div>
        </>
    )
}