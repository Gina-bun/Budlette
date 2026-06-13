import sleep from "../../../assets/sleep.png"
import water from "../../../assets/water.png"
import fire from "../../../assets/fire.png"
import "./StatRow.css"

export function StatRow() {
  return (
    <>
      <div>
        <div className="flex justify-center gap-4 py-5 px-3 md:items-center md:h-93">
          <div className="stat">
            <img src={sleep} alt="sleep" width={54} height={54} style={{marginLeft: "auto", marginRight: "auto"}} />
            <h3 className="pt-1.5">7h</h3>
             <p className="text-[18px]">sleep hours</p>
          </div>
          <div className="stat">
            <img src={water} alt="sleep" width={54} height={54} style={{marginLeft: "auto", marginRight: "auto"}} />
            <h3 className="pt-1.5">1.8L</h3>
            <p className="text-[18px]">water drank</p>
            </div>
          <div className="stat">
            <img src={fire} alt="sleep" width={54} height={54} style={{marginLeft: "auto", marginRight: "auto"}} />
            <h3 className="pt-1.5">19 days</h3>
           <p className="text-[18px]"> current streak</p>
            </div>
        </div>
      </div>
    </>
  );
}
