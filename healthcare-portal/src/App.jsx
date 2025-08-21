import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="p-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/analytics" element={<h1>Analytics Page</h1>} />
            <Route path="/patients" element={<h1>Patients Page</h1>} />
            <Route path="/reports" element={<h1>Reports Page</h1>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

