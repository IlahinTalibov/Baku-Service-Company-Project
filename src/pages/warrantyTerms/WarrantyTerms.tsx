import React, { useEffect, useState } from "react";
import WarrantyTermsComponent from "../../components/pages/warranty-terms/WarrantyTermsComponent";
import ContactSection from "../../components/shared/Contact/ContactSection";
import WarrantyServices from "./WarrantyTermsServices/WarrantyTermsServices";

export default function WarrantyTerms() {
  const [warrantry, setWarranry] = useState([])

 
  return (
    <div>
      <WarrantyTermsComponent />

      <div style={{ marginBottom: 100 }}>
        <ContactSection />
      </div>
    </div>
  );
}
