import React from "react";
import ItemRepairComponent from "../../components/pages/services/ItemRepairComponent";
import ContactSection from "../../components/shared/Contact/ContactSection";

export default function ItemRepair() {
  return (
    <div>
      <ItemRepairComponent />

      <div style={{ marginBottom: 100 }}>
        <ContactSection />
      </div>
    </div>
  );
}
