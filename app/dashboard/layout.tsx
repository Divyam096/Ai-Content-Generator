import React from "react";
import SideNav from "./_component/SideNav";
import Header from "./_component/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-foreground">
      <div className="flex">
        <div className="hidden md:block md:w-64 lg:w-72">
          <SideNav />
        </div>

        <div className="flex-1 md:ml-0">
          <Header />
          <main className="px-6 py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
