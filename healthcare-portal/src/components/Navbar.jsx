import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white px-4 py-3 flex items-center justify-between shadow-md">
      
      <h1 style={{ color: "red" }}>Healthcare Portal</h1>
      {/* Mobile Hamburger */}
      <button className="md:hidden" onClick={() => setOpen(!open)}>
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Links */}
      <div className={`flex-col md:flex md:flex-row md:gap-6 absolute md:static top-14 left-0 w-full bg-blue-600 md:w-auto transition ${open ? "flex" : "hidden"}`}>
        <Link to="/" onClick={() => setOpen(false)} className="p-2 hover:underline">Dashboard</Link>
        <Link to="/analytics" onClick={() => setOpen(false)} className="p-2 hover:underline">Analytics</Link>
        <Link to="/patients" onClick={() => setOpen(false)} className="p-2 hover:underline">Patients</Link>
        <Link to="/reports" onClick={() => setOpen(false)} className="p-2 hover:underline">Reports</Link>
      </div>
    </nav>
  );
}
<h1 style={{ color: "red" }}>Healthcare Portal</h1>
