import React from "react";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import blogImg from "../../../assets/images/pages/about/bg (1).png";
import styles from "./blog.module.scss";
import arrow_right from "../../../assets/images/pages/blog/ArrowRightWhite.png";

const blogData = [
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: blogImg,
  },
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: blogImg,
  },
];

const renderBlogItem = (item: any) => {
  return (
    <div className={styles.blog_item}>
      <div className={styles.blog_image}>
        <img src={item.image} alt={item.title} />
      </div>

      <div className={styles.title_btn}>
        <h3 style={{ margin: "12px 0 8px", fontSize: "18px" }}>{item.title}</h3>

        <button className={styles.arrow_btn}>
          <img src={arrow_right} />
        </button>
      </div>
    </div>
  );
};

export default function BlogComponent() {
  return (
    <section className="container">
      <SwipperComponent
        title={"Blog"}
        data={blogData}
        renderItem={renderBlogItem}
      />
    </section>
  );
}
