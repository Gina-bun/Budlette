import { GreetingHeader } from "./GreetingHeader/GreetingHeader";
import { WindowCard } from "../../components/WindowCard/WindowCard";
import { MoodCheckin } from "./MoodCheckin/MoodCheckin";
import { StatRow } from "./StatRow/StatRow";
import { MoodChart } from "./MoodChart/MoodChart";
import { DailyQuote } from "./DailyQuote/DailyQuote";
import { JournalFeed } from "./JournalFeed/JournalFeed";

export function Dashboard() {
  return (
    <>
       <div className="fixed top-0 py-1 bg-[#fafaec] z-100 w-full">
              <div className="logo text-center font-bold">
          <p>Budlette Dashboard</p>
        </div>
        <GreetingHeader />
        </div>
      <div className="py-3 grid gap-2">
     

        {/* dashbaord body */}
        <div className="grid gap-4 px-2 pt-24 pb-24">
            <WindowCard title="Today's mood" bgColor="bg-blue-200" height="h-22">
                 <MoodCheckin />
            </WindowCard>
        <WindowCard title="stats" bgColor="bg-green-300" height="h-42">
          <StatRow />
        </WindowCard>

        {/* mood chart and  journal feed*/}
        <div className="grid grid-cols-2 gap-2 bg-rose-200 p-1 pb-1">
            <WindowCard title=".☘︎ ݁˖" height="h-40" bgColor="bg-rose-300">
                 <MoodChart />
            </WindowCard>
           <WindowCard title="✎𓂃" height="h-40" bgColor="bg-zinc-300">
            <JournalFeed />
           </WindowCard>
        </div>

        <WindowCard title="Daily Quote" height="h-35" bgColor="bg-[#fafaec]">
            <DailyQuote />
        </WindowCard>
        
       
        </div>
      </div>
    </>
  );
}
