 "use client";

import { CreditCard, History, Home, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const MENU_ITEMS = [
  {
    name: "Home",
    icon: Home,
    path: "/dashboard",
  },
  {
    name: "History",
    icon: History,
    path: "/dashboard/history",
  },
  {
    name: "Billing",
    icon: CreditCard,
    path: "/dashboard/billing",
  },
  {
    name: "Setting",
    icon: Settings,
    path: "/dashboard/setting",
  },
];

function SideNav() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-full flex-col border-r bg-white px-6 py-8 shadow-sm">
      <div className="mb-8 flex items-center justify-center">
        <div className="flex h-14 w-28 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 text-sm font-semibold text-white">
          LOGO
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        {MENU_ITEMS.map((menu) => {
          const isActive = pathname === menu.path;
          const Icon = menu.icon;
          return (
            <Link
              key={menu.name}
              href={menu.path}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-primary text-white shadow-sm"
                  : "text-muted-foreground hover:bg-primary/10 hover:text-primary"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{menu.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export default SideNav;