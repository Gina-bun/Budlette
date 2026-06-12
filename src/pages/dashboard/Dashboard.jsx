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
      <div className="py-3 grid gap-2">
        <div className="logo text-center font-bold">
          <p>Budlette Dashboard</p>
        </div>
        <GreetingHeader />

        {/* dashbaord body */}
        <div className="overflow-y-auto grid gap-2">
             <MoodCheckin />
        <WindowCard title="stats" bgColor="bg-green-300" height="h-42">
          <StatRow />
        </WindowCard>

        {/* mood chart and  journal feed*/}
        <div className="grid max-sm:grid-cols-2">
          <MoodChart />
          <JournalFeed />
        </div>

        <DailyQuote />
        </div>
      </div>
    </>
  );
}
