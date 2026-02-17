"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { name: "Dashboard", path: "/doctor/dashboard" },
    { name: "Patient Records", path: "/doctor/patient-records" },
    { name: "Add Patient", path: "/doctor/add-patient" },
    { name: "Checkup", path: "/doctor/checkup" },
    { name: "Reports", path: "/doctor/reports" },
    { name: "Settings", path: "/doctor/settings" },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen p-6">
      <h1 className="text-2xl font-bold text-blue-600 mb-10">
        VisionCare
      </h1>

      <nav className="flex flex-col space-y-2">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.path}
            className={`px-4 py-2 rounded-lg transition ${
              pathname === link.path
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
