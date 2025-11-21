
"use client"
import React, { useState } from "react";
import SearchSection from "./_component/Searchselection";
import TemplateListSection from "./_component/templeatelistsearch";
export default function DashboardPage() {
    const [userSearchInput, setUserSearchInput] = useState<string | undefined>();
  return (
    <>
      <section className="space-y-6">
        <h1 className="text-3xl font-semibold text-foreground">Dashboard</h1>
        <div className="rounded-3xl border border-dashed border-muted-foreground/30 bg-white/60 p-10 text-sm text-muted-foreground">
          Start building your dashboard content here.
        </div>
      </section>

      <div>
        <SearchSection  onSearchInput = {(value : string ) => setUserSearchInput(value)} />

        <TemplateListSection userSearchInput = {userSearchInput} />
      </div>
    </>
  );
}
