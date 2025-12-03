import "./index.css";
import { Button } from "./components/Button";
import { Routes, Route, Link } from "react-router-dom";
import { TaskList } from "./components/TaskList";
import { Visualization } from "./pages/Visualization";

function App() {
  return (
    <div className="p-6">
      <nav className="flex gap-4 mb-6">
        <Link to="/" className="text-blue-500">
          <Button> Home </Button>
        </Link>
        <Link to="/settings" className="text-blue-500">
          <Button> Setting </Button>
        </Link>
        <Link to="/dash" className="text-blue-500">
          <Button> Dashboard </Button>
        </Link>
        <Link to="/visualization" className="text-blue-500">
          <Button> Visualization </Button>
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/dash" element={<Dash />} />
        <Route path="/visualization" element={<Visualization />} />
      </Routes>
    </div>
  );
}

function Home() {
  return <h1 className="text-2xl font-bold">Home Page</h1>;
}

function Settings() {
  return <h1 className="text-2xl font-bold">Settings Page</h1>;
}

function Dash() {
  return (
      <TaskList />
  );
}

export default App;

