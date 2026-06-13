import { Star, Folder, HomeIcon, User2 } from "lucide-react";
import "./Nav.css";

export function Nav() {
  return (
    <>
   <div>
       <div className="mobile md:hidden mx-auto fixed z-100 bg-purple-50">
        <div className="flex px-3 justify-between items-center max-md:fixed bottom-5 bg-blue-300 border-2 z-99 absolute left-5.5 w-[88vw] max-md:w-[92vw] h-15 ">
          <HomeIcon
            size={28}
            style={{ fill: "black", backgroundColor: "oklch(97.3% 0.071 103.193)" }}
            className="icon"
          />
          <Star size={30} style={{ fill: "black" }} className="icon" />
          <Folder size={29} style={{ fill: "black" }} className="icon" />
          <User2 size={29} style={{ fill: "black" }} className="icon" />
        </div>
        <div className="max-md:fixed relative right-4.5 bottom-4 bg-black w-[89vw] max-md:w-[92vw] h-15"></div>
      </div>

      <div className="desktop hidden md:flex h-screen">
        <nav className="flex flex-col gap-5">
            <a href="#" className="nav-link">Home</a>
            <a href="#" className="nav-link">Mood</a>
            <a href="#" className="nav-link">Journal</a>
            <a href="#" className="nav-link mt-auto">Profile</a>
        </nav>
      </div>
   </div>
    </>
  );
}
