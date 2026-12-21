"use client";

import React, { useState } from "react";
import { StickyHeader } from "./StickyHeader";
import { ComebackHero } from "./ComebackHero";
import { StatsStrip } from "./StatsStrip";
import { ReportCardSection } from "./ReportCardSection";
import { ReflectionSection } from "./ReflectionSection";
import { WardExplorerSection } from "./WardExplorerSection";
import { GovernanceSection } from "./GovernanceSection";
import { MythFactSection } from "./MythFactSection";
import { VoicesSection } from "./VoicesSection";
import { GrievanceSection } from "./GrievanceSection";
import { FloatingConnect } from "./FloatingConnect";
import { Footer } from "./Footer";

export function CampaignPageClient() {
  const [selectedWardForForm, setSelectedWardForForm] = useState<string>("");
  const [wardAutoSelected, setWardAutoSelected] = useState<boolean>(false);
  const [grievanceKey, setGrievanceKey] = useState<number>(0);

  const handleSelectWardForReport = (wardNumber: number) => {
    setSelectedWardForForm(String(wardNumber));
    setWardAutoSelected(true);
    setGrievanceKey((k) => k + 1);
    const target = document.getElementById("grievance-form");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleWardChange = (nextWard: string) => {
    setSelectedWardForForm(nextWard);
    setWardAutoSelected(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FCFF] text-[#334155]">
      {/* 1. Sticky Header */}
      <StickyHeader />

      <main className="flex-1">
        {/* 2. Comeback Hero (Split Screen) */}
        <ComebackHero />

        {/* 3. Floating Stats Strip (Overlapping Hero Bottom) */}
        <StatsStrip />

        {/* 4. The 2017–2022 Report Card (Proof Over Promises) */}
        <ReportCardSection />

        {/* 5. "What I Learned" (Honest Reflection) */}
        <ReflectionSection />

        {/* 6. Interactive Birgunj 32-Ward Explorer */}
        <WardExplorerSection onSelectWardForReport={handleSelectWardForReport} />

        {/* 7. Businessman for Good Governance */}
        <GovernanceSection />

        {/* 8. Myth vs. Fact (Setting the Record Straight) */}
        <MythFactSection />

        {/* 9. Voices from Birgunj */}
        <VoicesSection />

        {/* 10. Frictionless Grievance Form */}
        <GrievanceSection
          resetSignal={grievanceKey}
          ward={selectedWardForForm}
          onWardChange={handleWardChange}
          wardAutoSelected={wardAutoSelected}
        />
      </main>

      <Footer />

      {/* 10b. Floating WhatsApp / Viber Connect Bar */}
      <FloatingConnect />
    </div>
  );
}
