"use client";

import { usePathname } from "next/navigation";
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
import { useState } from "react";
import SidebarItem from "@/component/SidebarItem";

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // URL slug কে Title-এ কনভার্ট (access-control → Access Control)
  const rawSlug = pathname.split("/")[1] || "personnel";
  const slugToTitle = (slug: string) => {
    if (!slug) return "Personnel";
    return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  };
  const activeMenu = slugToTitle(rawSlug);

  // যেই সাবমেনু ওপেন আছে তার নাম ট্র্যাক করা
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  const menus: Record<
    string,
    Array<{
      icon: React.ReactNode;
      label: string;
      hasSubmenu?: boolean;
      submenu?: { label: string }[];
    }>
  > = {
    Personnel: [
      { icon: <Users />, label: "Employee List" },
      { icon: <Briefcase />, label: "Designation" },
      { icon: <Calendar />, label: "Leave Setup" },
    ],
    Device: [
      { icon: <Monitor />, label: "Device List" },
      { icon: <Settings />, label: "Device Config" },
    ],
    Attendance: [
      { icon: <Settings />, label: "Setting Guide" },
      { icon: <Briefcase />, label: "Setup" },
      { icon: <Timer />, label: "Rule" },
      { icon: <Calendar />, label: "Shift" },
      { icon: <UserCheck />, label: "Schedule Assignment" },
      { icon: <FileText />, label: "Schedule Preview" },
      { icon: <CheckSquare />, label: "Approvals" },
      { icon: <DollarSign />, label: "Benefit Management" },
      { icon: <FileText />, label: "Transaction Report" },
      { icon: <FileText />, label: "Daily Report" },
      { icon: <FileText />, label: "Weekly Report" },
    ],
    Payroll: [
      { icon: <DollarSign />, label: "Salary Sheet" },
      { icon: <FileText />, label: "Payslip" },
      { icon: <CreditCard />, label: "Overtime" },
    ],
    "Access Control": [
      { icon: <Shield />, label: "Access Level" },
      {
        icon: <Monitor />,
        label: "Device Permissions",
        hasSubmenu: true,
        submenu: [
          { label: "Door Settings" },
          { label: "Time Zone" },
          { label: "Holiday Setup" },
          { label: "First Card Unlock" },
          { label: "Anti-Passback" },
          { label: "Interlock" },
          { label: "Multi-Card Opening" },
        ],
      },
    ],
    Meeting: [
      { icon: <Calendar />, label: "Room Booking" },
      { icon: <Users />, label: "Meeting Attendance" },
    ],
    MTD: [
      { icon: <FolderOpen />, label: "MTD History" },
      { icon: <Settings />, label: "MTD Config" },
    ],
    System: [
      { icon: <Settings />, label: "System Logs" },
      { icon: <Users />, label: "User Roles" },
      { icon: <Shield />, label: "Permissions" },
    ],
  };

  const sidebarItems = menus[activeMenu] || [];

  return (
    <div className="flex min-h-screen">
   

      {/* MAIN CONTENT */}
      <div className="flex-1 bg-gray-100">{children}</div>
    </div>
  );
}
