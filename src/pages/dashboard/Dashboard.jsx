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
      <div className="grid md:max-h-screen md:mx-auto sm:overflow-hidden">
        <div className="fixed top-0 py-1 md:mx-auto bg-[#fafaec] z-100 w-full">
          <div className="logo text-center font-bold">
            <p className="text-xl pb-3 pt-1 md:hidden ">Budlette Dashboard</p>
          </div>
          <GreetingHeader />
        </div>

        <div className="py-3 my-3 grid gap-2 px-2 pt-24 max-md:pb-24 md:grid-cols-6 md:grid-rows-4">
          {/* dashbaord body */}
          <div className="md:col-span-4 md:row-span-2 ">
            <WindowCard title="Mood Chart" bgColor="bg-blue-200" height="h-48 md:h-100">
              <MoodChart />
            </WindowCard>
          </div>

          <div className="md:col-start-5 md:col-end-7 md:row-span-2">
            <WindowCard title="stats" bgColor="bg-green-300" height="h-42 md:h-100">
              <StatRow />
            </WindowCard>
          </div>

          <div className="grid grid-cols-2 gap-2 md:col-start-3 md:col-span-4 md:row-start-3 md:row-span-2">
            <WindowCard title=".☘︎ ݁˖" height="h-45 md:h-70" bgColor="bg-zinc-300">
              <MoodCheckin />
            </WindowCard>
            <WindowCard title="✎𓂃" height="h-45 md:h-70" bgColor="bg-zinc-300">
              <JournalFeed />
            </WindowCard>
          </div>

          <div className="md:col-span-2 md:row-span-2">
            <WindowCard
              title="Daily Quote"
              height="h-40 md:h-70"
              bgColor="bg-[#fafaec]"
            >
              <DailyQuote />
            </WindowCard>
          </div>
        </div>
      </div>
    </>
  );
}
