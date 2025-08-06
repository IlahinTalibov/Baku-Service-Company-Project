import React from "react";
import ContactSection from "../../components/shared/Contact/ContactSection";
import CampaignComp from "../../components/pages/campaigns/CampaginComp";
import CampaginHero from "../../components/pages/campaigns/campaginHero/CampaginHero";

export default function Campaign() {
  return (
    <div>
      <CampaginHero />
      <CampaignComp />
      <div style={{ marginBottom: 60 }}>
        <ContactSection />
      </div>
    </div>
  );
}
