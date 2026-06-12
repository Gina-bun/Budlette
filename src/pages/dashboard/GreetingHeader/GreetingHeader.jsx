

export function GreetingHeader(){

    const options = {weekday: "long", year: "numeric", month: "long", day: "numeric"}
    const date = new Date()
    const dateString = date.toLocaleDateString("en-US", options)
    return (
        <>
        <h1 className="text-xl font-medium">Hi Gina</h1>
        <p className="text-md">{dateString}</p>
        </>
    )
}