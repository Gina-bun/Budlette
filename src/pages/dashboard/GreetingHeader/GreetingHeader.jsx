

export function GreetingHeader(){

    const options = {weekday: "long", year: "numeric", month: "long", day: "numeric"}
    const date = new Date()
    const dateString = date.toLocaleDateString("en-US", options)
    return (
        <>
        <div className="pl-3 md:py-2 md:flex-col md:justify-center md:items-center">
            <h1 className="text-[14px] font-bold">Hi Gina!<span className="text-indigo-500">(๑'ᵕ'๑)⸝*</span></h1>
        <p className="text-[18px] font-medium">{dateString}</p>
        </div>
        </>
    )
}