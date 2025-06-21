import React from "react";
import CampaignsComponent from "../../components/pages/campaigns/CampaignsComponent";
import ContactSection from "../../components/shared/Contact/ContactSection";

export default function Campaigns() {
  return (
    <div>
      <CampaignsComponent />
   
     
      <div style={{ marginBottom: 100 }}>
        <ContactSection />
      </div>
    </div>
  );
}
