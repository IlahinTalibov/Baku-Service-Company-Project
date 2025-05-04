import React, { useEffect, useState } from "react";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import styles from "./VideoTutorials.module.scss";
import PlayIcon from "../../../assets/images/pages/blog/PlayIcon.svg";
import AllVideoServices from "../../../pages/videoTutorials/allVideoService/AllVideoService";
import VideoTutorialsModal from "./VideoTutorialsModal";
import LoadingComponent from "../../LodingComponent/LoadingComponent";

export default function VideoTutorialsComponent() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const fetchVideos = async () => {
      try {
        const response = await AllVideoServices.allVideo();

        if (response && Array.isArray(response.videos)) {
          setVideos(response.videos);
        } else {
          setVideos([]);
        }
      } catch (error) {
        console.error("Video məlumatlarını almaq mümkün olmadı", error);
        setVideos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  if (loading) {
    return <LoadingComponent bgColor="#fff" />;
  }

  const renderItem = (item: any) => (
    <div className={styles.item}>
      <div className={styles.item_image}>
        <img src={item.cover_image} alt={item.title} />
      </div>
        <p>{item.time}</p>
      <div className={styles.title_btn}>
        <h3 style={{ margin: "12px 0 8px", fontSize: "18px" }}>{item.title}</h3>
        <button onClick={() => setSelectedVideo(item.link)}>
          <img src={PlayIcon} alt="play icon" />
        </button>
      </div>
    </div>
  );
  console.log("video gornurmu:", selectedVideo);

  return (
    <section className="container">
      <SwipperComponent
        title="Video təlimlər"
        data={videos}
        renderItem={renderItem}
      />

      {selectedVideo && (
        <VideoTutorialsModal
          videoUrl={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </section>
  );
}
