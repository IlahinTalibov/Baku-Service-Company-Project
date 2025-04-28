import React from "react";
import VideoTutorialsComponent from "../../components/pages/video-tutorials/VideoTutorialsComponent";
import ContactSection from "../../components/shared/Contact/ContactSection";

export default function VideoTutorials() {
  return (
    <div>
      <VideoTutorialsComponent />

      <div style={{ marginBottom: 100 }}>
        <ContactSection />
      </div>
    </div>
  );
}
