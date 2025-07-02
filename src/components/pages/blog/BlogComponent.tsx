import { useEffect, useState } from "react";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import styles from "./blog.module.scss";
import arrow_right from "../../../assets/images/pages/blog/ArrowRightWhite.png";
import HomeServices from "../../../pages/home/homeService/HomeService";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import LoadingComponent from "../../LodingComponent/LoadingComponent";

const BlogComponent = () => {
  const [allBlogs, setAllBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const res = await HomeServices.AllBlogsData();
        if (res.status && Array.isArray(res.data)) {
          setAllBlogs(res.data);
        }
      } catch (error) {
        console.log(error, " data error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  const translations  = useSelector(
    (state: RootState) => state.translations.data
  );

  if (loading) {
    return <LoadingComponent bgColor="#fff" />;
  }

  const renderBlogItem = (item: any) => {
    return (
     <Link to={`/blogDetail/${item.id}`}>
      <div className={styles.blog_item} key={item.id}>
        <div className={styles.blog_image}>
          <img src={item.image} alt={item.title} />
        </div>
        <p>{item.date}</p>
        <div className={styles.title_btn}>
          <h3 style={{ margin: "12px 0 8px", fontSize: "18px" }}>
            {item.title}
          </h3>
          <Link to={`/blogDetail/${item.id}`}>
            <button className={styles.arrow_btn}>
              <img src={arrow_right} alt="arrow" />
            </button>
          </Link>
        </div>
      </div>
     </Link>
    );
  };

  return (
    <section className="container">
      <SwipperComponent
        title={translations.blog}
        data={allBlogs.length > 0 ? allBlogs : allBlogs}
        renderItem={renderBlogItem}
      />
    </section>
  );
};

export default BlogComponent;
