import { Star, Folder, HomeIcon, User2 } from "lucide-react";
import "./Nav.css";

export function Nav() {
  return (
    <>
      <div className="mx-auto fixed z-100 bg-purple-50">
        <div className="flex px-3 justify-between items-center max-sm:fixed bottom-5 bg-blue-300 border-2 z-99 absolute left-5.5 w-[88vw] h-15 ">
          <HomeIcon
            size={28}
            style={{ fill: "black", backgroundColor: "oklch(97.3% 0.071 103.193)" }}
            className="icon"
          />
          <Star size={30} style={{ fill: "black" }} className="icon" />
          <Folder size={29} style={{ fill: "black" }} className="icon" />
          <User2 size={29} style={{ fill: "black" }} className="icon" />
        </div>
        <div className="max-sm:fixed relative right-4.5 bottom-4 bg-black w-[89vw] h-15"></div>
      </div>
    </>
  );
}
