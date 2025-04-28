import React from "react";
import styles from "./VideoTutorialsModal.module.scss";
import closeSvg from "../../../assets/images/Close.svg"

interface VideoModalProps {
  videoUrl: string;
  onClose: () => void;
}

const VideoTutorialsModal: React.FC<VideoModalProps> = ({ videoUrl, onClose }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <button className={styles.closeButton} onClick={onClose}>
          <img src={closeSvg} alt="close btn" />
        </button>
        <iframe src={videoUrl} className={styles.iframe} title="Video Tutorial"
          width="100%"
          height="100%"
          frameBorder="0"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen></iframe>
        <button className={styles.pauseButton} onClick={handlePause}>
          <p></p>
        </button>
      </div>
    </div>
  );
};

export default VideoTutorialsModal;
