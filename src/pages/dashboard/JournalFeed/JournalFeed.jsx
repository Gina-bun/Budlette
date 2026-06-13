import notebook from "../../../assets/notebook.png"


export function JournalFeed(){

    return (
        <>
      
       <div className="flex flex-col text-center font-medium justify-center text-[12px] h-38 md:h-63.5 bg-amber-100">
        
            <img src={notebook}  alt="notebook icon" width={84} height={84} style={{marginLeft: "auto", marginRight: "auto", marginTop: "auto"}} />

          <h2 className="mt-auto pb-1 text-[8px] md:text-[10px] md:mb-auto">Journal Feed</h2>
       </div>
        </>
    ) 
}