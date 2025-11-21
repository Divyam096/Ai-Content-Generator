"use client"

import { Search } from "lucide-react";
import React from "react";

function Header() {
  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-5 shadow-sm">
      <div className="flex w-full max-w-xl items-center gap-3 rounded-2xl border bg-white px-4 py-2 shadow-sm">
        <Search className="h-5 w-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          suppressHydrationWarning
        />
      </div>

      <div className="ml-6 flex items-center">
        <span className="flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white shadow-sm">
          🔥 Join Membership just for $9.99/Month
        </span>
      </div>
    </header>
  );
}

export default Header;
