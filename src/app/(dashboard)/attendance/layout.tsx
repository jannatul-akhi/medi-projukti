"use client";

import { usePathname } from "next/navigation";
import SidebarItem from "@/component/SidebarItem";

import {
  Settings,
  Briefcase,
  Timer,
  Calendar,
  UserCheck,
  FileText,
  DollarSign,
  CheckSquare,
  Users,
  Monitor,
  Shield,
  CreditCard,
  FolderOpen,
} from "lucide-react";

export default function Layout({ children }) {
  const pathname = usePathname();

  // extract module name from URL
  const rawMenu = pathname.split("/")[1] || "Attendance";

  // convert slug → Capital Title
  const activeMenu = rawMenu
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const menus = {
    Attendance: [
      { icon: <Settings />, label: "Setting Guide" },
      { icon: <Briefcase />, label: "Setup" },
      { icon: <Timer />, label: "Rule" },
      { icon: <Calendar />, label: "Shift" },
      { icon: <FileText />, label: "Daily Report" },
      { icon: <FileText />, label: "Weekly Report" },
      { icon: <FileText />, label: "Monthly Report" },
      { icon: <FileText />, label: "Summary Report" },
      { icon: <Settings />, label: "Configurations" },
    ],
  };

  const sidebarItems = menus[activeMenu] || [];

  return (
    <div className="flex">
      {/* RIGHT CONTENT */}
      <div className="flex-1 bg-gray-200 p-5">{children}</div>
    </div>
  );
}
