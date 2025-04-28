import React from "react";
import FavoritesComponent from "../../components/pages/favourites/FavoritesComponent";
import ContactSection from "../../components/shared/Contact/ContactSection";

export default function Favorites() {
  return (
    <div>
      <FavoritesComponent />
      <div style={{ marginBottom: 100 }}>
        <ContactSection />
      </div>
    </div>
  );
}
