import React, { useEffect, useState } from "react";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import blogImg from "../../../assets/images/pages/about/bg (1).png";
import styles from "./blog.module.scss";
import arrow_right from "../../../assets/images/pages/blog/ArrowRightWhite.png";
import HomeServices from "../../../pages/home/homeService/HomeService";
import { Link } from "react-router-dom";

// const blogData = [
//   {
//     id: 1,
//     title: "Güzəştli xidmətlə bağlı yeniliklər",
//     image: blogImg,
//   },
//   {
//     id: 2,
//     title: "Güzəştli xidmətlə bağlı yeniliklər",
//     image: blogImg,
//   },
// ];

const BlogComponent = () => {
  const [allBlogs, setAllBlogs] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await HomeServices.AllBlogsData();
        console.log(res.data, "AllBlogsData");

        if (res.status && Array.isArray(res.data)) {
          setAllBlogs(res.data);
        }
      } catch (error) {
        console.log(error, " data error");
      }
    };

    fetchData();
  }, []);

  const renderBlogItem = (item: any) => {
    return (
      <div className={styles.blog_item} key={item.id}>
        <div className={styles.blog_image}>
          <img src={item.image} alt={item.title} />
        </div>

        <div className={styles.title_btn}>
          <h3 style={{ margin: "12px 0 8px", fontSize: "18px" }}>
            {item.title}
            {/* {item.id} */}
          </h3>

          <Link to={`/blogDetail/${item.id}`}>
            <button className={styles.arrow_btn}>
              <img src={arrow_right} alt="arrow" />
            </button>
          </Link>
        </div>
      </div>
    );
  };

  return (
    <section className="container">
      <SwipperComponent
        title={"Blog"}
        data={allBlogs.length > 0 ? allBlogs : allBlogs}
        renderItem={renderBlogItem}
      />
    </section>
  );
};

export default BlogComponent;
