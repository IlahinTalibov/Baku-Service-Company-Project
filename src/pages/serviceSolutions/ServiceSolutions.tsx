import React from "react";
import ServiceSolutionsComponent from "../../components/pages/service-solutions/ServiceSolutionsComponent";
import ContactSection from "../../components/shared/Contact/ContactSection";

export default function ServiceSolutions() {
  return (
    <div>
      <ServiceSolutionsComponent />

      <div style={{ marginBottom: 100 }}>
        <ContactSection />
      </div>
    </div>
  );
}
