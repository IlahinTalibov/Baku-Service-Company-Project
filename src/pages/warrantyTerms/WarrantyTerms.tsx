import React from "react";
import WarrantyTermsComponent from "../../components/pages/warranty-terms/WarrantyTermsComponent";
import ContactSection from "../../components/shared/Contact/ContactSection";

export default function WarrantyTerms() {
  return (
    <div>
      <WarrantyTermsComponent />

      <div style={{ marginBottom: 100 }}>
        <ContactSection />
      </div>
    </div>
  );
}
