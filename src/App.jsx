import { Dashboard } from "./pages/dashboard/Dashboard";
import { Nav } from "./components/Nav/Nav";
import "./App.css";

function App() {
  return (
    <>
      <div className="md:grid grid-cols-7">
        <div className="max-md:hidden md:col-span-1 border-r-2 md:max-h-screen ">
          <p className="font-bold pb-3 pt-1 text-2xl">Budlette Dashboard</p>
          <Nav />
        </div>
        <div className="md:col-span-6">
          <Dashboard />
        </div>
        <div className="md:hidden">
          <Nav />
        </div>
      </div>
    </>
  );
}

export default App;
