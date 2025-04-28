import React from "react";
import BlogComponent from "../../components/pages/blog/BlogComponent";
import ContactSection from "../../components/shared/Contact/ContactSection";

export default function Blog() {
  return (
    <div>
      <BlogComponent />

      <div style={{ marginBottom: 100 }}>
        <ContactSection />
      </div>
    </div>
  );
}
