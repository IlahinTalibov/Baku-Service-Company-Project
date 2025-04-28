import React from "react";
import BlogComponent from "../../components/pages/blog/BlogComponent";
import ContactSection from "../../components/shared/Contact/ContactSection";
import BlogDetailComponent from "../../components/pages/blog-detail/BlogDetailComponent";

export default function BlogDetail() {
  return (
    <div>
      <BlogDetailComponent />
      <div style={{ marginBottom: 100 }}>
        <ContactSection />
      </div>
    </div>
  );
}
