import React from "react";
import FavoritesComponent from "../../components/pages/favourites/FavoritesComponent";
import ContactSection from "../../components/shared/Contact/ContactSection";
import Contact from "../contact/Contact";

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
