import React, { useEffect, useState } from "react";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import styles from "./VideoTutorials.module.scss";
import PlayIcon from "../../../assets/images/pages/blog/PlayIcon.svg";
import AllVideoServices from "../../../pages/videoTutorials/allVideoService/AllVideoService";
import VideoTutorialsModal from "./VideoTutorialsModal";
// import LoadingComponent from "../../LodingComponent/LoadingComponent";
import { RootState } from "../../../redux/store";
import { useSelector } from "react-redux";

export default function VideoTutorialsComponent() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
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
  }, [selectedLanguage]);

  // if (loading) {
  //   return <LoadingComponent bgColor="#fff" />;
  // }

  const renderItem = (item: any) => (
    <div className={styles.item}>
      <div className={styles.item_image}>
        <img src={item.cover_image} alt={item.title} />
      </div>
      <p>{item.time}</p>
      <div className={styles.title_btn}>
        <h3 className={styles.title}>{item.title}</h3>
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
        title={translations?.videoTutorials}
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
