import React from "react";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import blogImg from "../../../assets/images/pages/about/bg (1).png";
import styles from "./VideoTutorials.module.scss";
import PlayIcon from "../../../assets/images/pages/blog/PlayIcon.svg";

const videoTutorialsData = [
  {
    id: 1,
    title: "Xidmətin sifarişi ilə bağlı video təlimi izlə",
    image: blogImg,
  },
  {
    id: 2,
    title: "Xidmətin sifarişi ilə bağlı video təlimi izlə",
    image: blogImg,
  },
  {
    id: 3,
    title: "Xidmətin sifarişi ilə bağlı video təlimi izlə",
    image: blogImg,
  },
];

const renderItem = (item: any) => {
  return (
    <div className={styles.item}>
      <div className={styles.item_image}>
        <img src={item.image} alt={item.title} />
      </div>

      <div className={styles.title_btn}>
        <h3 style={{ margin: "12px 0 8px", fontSize: "18px" }}>{item.title}</h3>

        <button>
          <img src={PlayIcon} alt="play icon" />
        </button>
      </div>
    </div>
  );
};

export default function VideoTutorialsComponent() {
  return (
    <section className="container">
      <SwipperComponent
        title={"Video təlimlər"}
        data={videoTutorialsData}
        renderItem={renderItem}
      />
    </section>
  );
}
