import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", href: "#dashboard" },
    { name: "Manage Trains", href: "#manage" },
    { name: "Conflicts", href: "#conflicts" },
    { name: "Optimization", href: "#optimize" },
    { name: "Visualization", href: "#visual" }
  ];

  return (
    <nav className="w-full nav-glass fixed top-0 left-0 z-50 py-4">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-blue-300 tracking-wide drop-shadow-md"
        >
          Railway Timetable
        </motion.h1>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              whileHover={{ scale: 1.15 }}
              className="font-medium text-slate-200 hover:text-blue-300 transition"
            >
              {item.name}
            </motion.a>
          ))}
        </div>

        {/* Mobile Button */}
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden nav-glass p-4 space-y-4"
        >
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="block text-slate-300 font-medium hover:text-blue-300"
              onClick={() => setOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
