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
      <div className="px-3 pt-3">
        <div className="logo text-center font-bold">
            <p>Budlette Dashboard</p>
        </div>
        <GreetingHeader />
        <MoodCheckin />
        <WindowCard title="stats" bgColor="bg-green-300" height="h-42">
          <StatRow />
        </WindowCard>
        <MoodChart />
        <DailyQuote />
        <JournalFeed />
      </div>
    </>
  );
}
