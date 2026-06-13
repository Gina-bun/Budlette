import { LiaWindowMinimize } from "react-icons/lia";
import { VscChromeMaximize } from "react-icons/vsc";
import { LiaWindowCloseSolid } from "react-icons/lia";

export function WindowCard({children, title, bgColor, height}){

    return(
        <>
      <div className="relative">
            <div className={`wrapper ${bgColor} border-2 ${height} relative w-[99%] z-10`}>
            <div className="title-bar border-b-2 flex justify-between items-center px-1">
                <h3 className="font-bold">{title}</h3>
                <div className="flex gap-1 items-center justify-end">
                    <LiaWindowMinimize size={20} style={{strokeWidth: "1px"}}/>
                    <VscChromeMaximize size={21.5} style={{strokeWidth: ".5px"}}/>
                    <LiaWindowCloseSolid size={20} style={{strokeWidth: "1px"}}/>
                </div>
            </div>
            {children}
        </div>
        <div className={`bg-black ${height} w-[99%] absolute top-1 left-1 -z-10`}>
 
        </div>
      </div>

        
        </>
    )
}