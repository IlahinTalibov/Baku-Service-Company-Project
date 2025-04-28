import React from "react";
import CampaignsComponent from "../../components/pages/campaigns/CampaignsComponent";
import ContactSection from "../../components/shared/Contact/ContactSection";
import CampaignComp from "../../components/pages/campaigns/CampaginComp";

export default function Campaign() {
  return (
    <div>
      <CampaignComp />
      <div style={{ marginBottom: 0 }}>
        <ContactSection />
      </div>
    </div>
  );
}
