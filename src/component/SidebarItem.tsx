import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import { ReactNode } from "react";

interface SubmenuItem {
  label: string;
}

interface SidebarItemProps {
  icon: ReactNode;
  label: string;
  hasSubmenu?: boolean;
  submenu?: SubmenuItem[];
  isOpen?: boolean;
  onToggle?: () => void;
}

export default function SidebarItem({
  icon,
  label,
  hasSubmenu = false,
  submenu = [],
  isOpen = false,
  onToggle,
}: SidebarItemProps) {
  return (
    <div>
      <button
        onClick={onToggle}
        className={clsx(
          "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-all",
          "hover:bg-gray-800 hover:text-white focus:outline-none",
        )}
      >
        <div className="flex items-center gap-3">
          <span className="text-cyan-400">{icon}</span>
          <span>{label}</span>
        </div>

        {hasSubmenu && (
          <ChevronDown
            className={clsx(
              "h-4 w-4 transition-transform duration-200",
              isOpen && "rotate-180",
            )}
          />
        )}
      </button>

      {/* Submenu */}
      {hasSubmenu && isOpen && (
        <div className="mt-1 space-y-1 border-l-2 border-gray-700 pl-9">
          {submenu.map((sub, i) => (
            <button
              key={i}
              className="block w-full rounded py-1.5 text-left text-sm text-gray-400 transition hover:bg-gray-800 hover:text-white"
            >
              {sub.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
