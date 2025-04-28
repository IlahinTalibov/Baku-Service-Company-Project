import React from "react";
import ServicesComponent from "../../components/pages/services/ServicesComponent";
import ContactSection from "../../components/shared/Contact/ContactSection";

export default function Services() {
  return (
    <div>
      <ServicesComponent />

      <div style={{ marginBottom: 100 }}>
        <ContactSection />
      </div>
    </div>
  );
}
