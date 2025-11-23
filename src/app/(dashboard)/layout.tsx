// src/app/(dashboard)/layout.tsx
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

// আইকনগুলো
import {
  Users,
  Briefcase,
  Calendar,
  Monitor,
  Settings,
  Timer,
  UserCheck,
  FileText,
  CheckSquare,
  DollarSign,
  Shield,
  CreditCard,
  FolderOpen,
  Building2,
  Clock,
  Users2,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const segment = pathname.split("/")[1] || "personnel";
  const activeSection = segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  const [openMenus, setOpenMenus] = useState<string[]>([]);

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label],
    );
  };

  // সব সেকশনের মেনু + সাবমেনু
  const sidebarMenus: Record<string, any[]> = {
    Personnel: [
      {
        icon: <Users />,
        label: "Employee List",
        submenu: ["Add Employee", "Import", "Export", "Inactive Employees"],
      },
      {
        icon: <Briefcase />,
        label: "Designation",
        submenu: ["Department", "Job Title", "Grade"],
      },
      {
        icon: <Building2 />,
        label: "Branch/Location",
        submenu: ["Add Branch", "Location List"],
      },
      {
        icon: <Calendar />,
        label: "Leave Setup",
        submenu: ["Leave Type", "Leave Balance", "Holiday List"],
      },
    ],
    Device: [
      {
        icon: <Monitor />,
        label: "Device List",
        submenu: ["Add Device", "Sync Devices", "Device Logs"],
      },
      {
        icon: <Settings />,
        label: "Device Config",
        submenu: ["Time Zone", "Access Group", "Bell Schedule"],
      },
    ],
    Attendance: [
      {
        icon: <Settings />,
        label: "Setting Guide",
        submenu: ["First Time Setup", "Common Issues"],
      },
      {
        icon: <Briefcase />,
        label: "Setup",
        submenu: ["Company Rules", "Work Schedule", "OT Rules"],
      },
      {
        icon: <Timer />,
        label: "Rule",
        submenu: ["Late Rule", "Early Leave", "Absent Rule"],
      },
      {
        icon: <Calendar />,
        label: "Shift",
        submenu: ["Create Shift", "Shift List", "Roster"],
      },
      {
        icon: <UserCheck />,
        label: "Schedule Assignment",
        submenu: ["Assign Shift", "Bulk Assign"],
      },
      {
        icon: <FileText />,
        label: "Approvals",
        submenu: ["Leave Approval", "OT Approval", "Manual Entry"],
      },
    ],
    Payroll: [
      {
        icon: <DollarSign />,
        label: "Salary Sheet",
        submenu: ["Generate Sheet", "View History"],
      },
      {
        icon: <FileText />,
        label: "Payslip",
        submenu: ["Generate", "Send Email"],
      },
      {
        icon: <CreditCard />,
        label: "Overtime",
        submenu: ["OT Calculation", "OT Report"],
      },
      {
        icon: <Settings />,
        label: "Payroll Settings",
        submenu: ["Tax Setup", "Allowance", "Deduction"],
      },
    ],
    "Access Control": [
      {
        icon: <Shield />,
        label: "Access Level",
        submenu: ["Create Level", "Assign Users"],
      },
      {
        icon: <Monitor />,
        label: "Device Permissions",
        submenu: [
          "Door Settings",
          "Time Zone",
          "Holiday Setup",
          "First Card Unlock",
          "Anti-Passback",
          "Interlock",
        ],
      },
    ],
    Meeting: [
      {
        icon: <Calendar />,
        label: "Room Booking",
        submenu: ["Book Room", "My Bookings"],
      },
      {
        icon: <Users2 />,
        label: "Meeting Attendance",
        submenu: ["Mark Attendance", "Report"],
      },
    ],
    MTD: [
      {
        icon: <FolderOpen />,
        label: "MTD History",
        submenu: ["Download Logs", "Clear Data"],
      },
      {
        icon: <Settings />,
        label: "MTD Config",
        submenu: ["Upload Config", "Test Connection"],
      },
    ],
    System: [
      {
        icon: <Settings />,
        label: "System Logs",
        submenu: ["Error Log", "Activity Log"],
      },
      {
        icon: <Users />,
        label: "User Roles",
        submenu: ["Create Role", "Permissions"],
      },
    ],
  };

  const currentMenu = sidebarMenus[activeSection] || [];

  return (
    <div className="flex min-h-screen">
      {/* TOP NAV */}
      <div className="fixed top-0 right-0 left-0 z-50 bg-gradient-to-r from-cyan-500 to-blue-700 text-white">
        <div className="flex items-center justify-between px-6">
          <div className="flex items-center gap-10">
            <Link href="/" className="text-2xl font-bold tracking-tight">
              <span className="text-black">ZK</span>Teco
            </Link>

            {/* <nav className="flex gap-8">
              {[
                "Personnel",
                "Device",
                "Attendance",
                "Access Control",
                "Payroll",
                "Meeting",
                "MTD",
                "System",
              ].map((item) => {
                const href =
                  item === "Access Control"
                    ? "/access-control"
                    : `/${item.toLowerCase()}`;
                const isActive = pathname.startsWith(href);
                return (
                  <Link
                    key={item}
                    href={href}
                    className={clsx(
                      "relative px-4 py-3 text-sm font-medium transition-all",
                      isActive
                        ? "text-white"
                        : "text-white/70 hover:text-white",
                    )}
                  >
                    {item}
                    {isActive && (
                      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
                        <div className="h-0 w-0 border-r-[14px] border-b-[14px] border-l-[14px] border-r-transparent border-b-gray-100 border-l-transparent" />
                      </div>
                    )}
                  </Link>
                );
              })}
            </nav> */}
            {/* TOP NAVBAR - */}
            <nav className="flex gap-8">
              {[
                "Personnel",
                "Device",
                "Attendance",
                "Access Control",
                "Payroll",
                "Meeting",
                "MTD",
                "System",
              ].map((item) => {
                const href =
                  item === "Access Control"
                    ? "/access-control"
                    : `/${item.toLowerCase()}`;
                const isActive = pathname.startsWith(href);

                return (
                  <Link
                    key={item}
                    href={href}
                    className={clsx(
                      "relative px-6 py-6 text-sm font-medium transition-all duration-300",
                      // Active State
                      isActive
                        ? "bg-[#306485] text-white"
                        : "text-white/70 hover:bg-[#306485]/60 hover:text-white",
                    )}
                  >
                    {item}

                    {/* Active Indicator Triangle */}
                    {isActive && (
                      <div className="absolute -bottom-0 left-1/2 -translate-x-1/2">
                        <div className="h-0 w-0 border-r-[14px] border-b-[14px] border-l-[14px] border-r-transparent border-b-gray-100 border-l-transparent" />
                      </div>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded bg-red-500 px-2 py-1 text-xs font-bold">
              60
            </div>
            <div className="h-9 w-9 rounded-full border-2 border-white bg-gray-400 shadow-md" />
          </div>
        </div>
      </div>

      {/* SIDEBAR */}
      <div className="fixed top-16 left-0 h-full w-64 overflow-y-auto bg-gray-900 pt-6 text-gray-300">
        <div className="px-5">
          <h2 className="mb-6 text-lg font-bold text-white">{activeSection}</h2>
          <nav className="space-y-1">
            {currentMenu.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() => item.submenu && toggleMenu(item.label)}
                  className={clsx(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-all",
                    "hover:bg-gray-800 hover:text-white",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-cyan-400">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                  {item.submenu && (
                    <ChevronDown
                      className={clsx(
                        "h-4 w-4 transition-transform",
                        openMenus.includes(item.label) && "rotate-180",
                      )}
                    />
                  )}
                </button>

                {/* Submenu Dropdown */}
                {item.submenu && openMenus.includes(item.label) && (
                  <div className="mt-1 space-y-1 border-l-2 border-gray-700 pl-8">
                    {item.submenu.map((sub: string) => (
                      <button
                        key={sub}
                        className="block w-full py-1.5 text-left text-sm text-gray-400 transition hover:text-white"
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="mt-16 ml-64 flex-1 bg-gray-50 p-8">{children}</div>
    </div>
  );
}
